import type {Attribute, Feature, FeatureOption} from '@/components/product-feed/settings/product-selection/type';

export const ATTRIBUTE_SEARCH_LIMIT = 50;

export const newFilter = () => ({
  id: crypto.randomUUID(),
});

export const getFeatureByOptions = (
  features: Feature[],
  options: FeatureOption[],
): Feature | undefined => {
  function featureContainValues(feature: Feature, values: FeatureOption[]) {
    return values.some(
      (value: FeatureOption) => feature.values.some(
        (featureValue: FeatureOption) => featureValue.id === value.id,
      ),
    );
  }

  return features.find((feature: Feature) => featureContainValues(feature, options));
};

export const searchAttributes = (
  attributes: Attribute[],
  search: string,
  limit: number = ATTRIBUTE_SEARCH_LIMIT,
): {items: Attribute[], hasMore: boolean} => {
  const needle = search.trim().toLowerCase();
  const items: Attribute[] = [];

  for (let index = 0; index < attributes.length; index += 1) {
    const attribute = attributes[index];

    if (!needle || attribute.value.toLowerCase().includes(needle)) {
      if (items.length === limit) {
        return {items, hasMore: true};
      }
      items.push(attribute);
    }
  }

  return {items, hasMore: false};
};

export default {newFilter, getFeatureByOptions, searchAttributes};
