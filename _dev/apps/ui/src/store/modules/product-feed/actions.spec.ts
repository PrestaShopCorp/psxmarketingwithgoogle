import cloneDeep from 'lodash.clonedeep';
import createFetchMock from 'vitest-fetch-mock';
import {initOnboardingClient} from 'mktg-with-google-common/api/onboardingClient';
import {createProductFeedApiPayload} from './actions';
import {shippingPhpExportWithIssues} from '@/../.storybook/mock/shipping-settings';
import {ShopShippingCollectionType, ShopShippingInterface} from '@/providers/shipping-settings-provider';
import {productValidationListMock} from '@/../.storybook/mock/api-routes/product-validations';
import ActionsTypes from '@/store/modules/product-feed/actions-types';
import DeliveryType from '@/enums/product-feed/delivery-type';
import actions from '@/store/modules/product-feed/actions';
import {ProductStatus} from './state';
import {formatMappingToApi} from '@/utils/AttributeMapping';
import {productFeedIsConfigured, productFeedEstimateConfigured} from '@/../.storybook/mock/product-feed';

const allDetailsFromState = {
  autoImportTaxSettings: false,
  shippingSetup: 'import',
  targetCountries: ['FR', 'IT'],
  shippingSettings: [
    {
      collection: 'carriers',
      id: '189',
      properties: {
        id_carrier: '273',
        id_reference: '189',
        name: 'GLS Chez vous ++',
        carrier_taxes_rates_group_id: '1',
        url: 'https://gls-group.eu/FR/fr/suivi-colis?match=@',
        active: true,
        deleted: false,
        shipping_handling: 0,
        free_shipping_starts_at_price: 0,
        free_shipping_starts_at_weight: 0,
        disable_carrier_when_out_of_range: true,
        is_module: true,
        is_free: false,
        shipping_external: true,
        need_range: true,
        external_module_name: 'nkmgls',
        max_width: 0,
        max_height: 0,
        max_depth: 0,
        max_weight: 129,
        grade: 0,
        delay:
          'Vous êtes prévenus par mail et SMS de la date et du créneau horaire de livraison.',
        currency: 'EUR',
        weight_unit: 'kg',
        country_ids: 'FR,MC',
      },
    },
  ],
  additionalShippingSettings: {
    deliveryDetails: [
      {
        deliveryType: 'delivery',
        minHandlingTimeInDays: 0,
        maxHandlingTimeInDays: 0,
        minTransitTimeInDays: 1,
        maxTransitTimeInDays: 3,
        enabledCarrier: true,
        country: 'FR',
        delay:
          'Vous êtes prévenus par mail et SMS de la date et du créneau horaire de livraison.',
        name: 'Chez vous',
        carrierId: '189',
      },
    ],
  },
  estimateCarriers: [],
  attributeMapping: formatMappingToApi([
    {
      category: 'commons',
      fields: [
        {
          label: 'Description',
          name: 'description',
          tooltip: true,
          recommended: [{name: ['description'], type: 'product'}],
          mapped: [{name: ['description_short'], type: 'product'}, {name: ['description'], type: 'product'}],
          required: true,
        },
        {
          label: 'GTIN* (EAN, JAN, ISBN, UPC, ITF-14)',
          name: 'gtin',
          tooltip: true,
          recommended: [],
          mapped: [],
          required: false,
        },
        {
          label: 'MPN (Manufacturer Part Number)',
          name: 'mpn',
          tooltip: true,
          recommended: [{name: ['mpn'], type: 'product'}],
          mapped: [
            {name: ['mpn'], type: 'product'},
          ],
          required: true,
        },
        {
          label: 'Brand',
          name: 'brand',
          tooltip: false,
          recommended: [{name: ['manufacturer'], type: 'product'}],
          mapped: [
            {name: ['manufacturer'], type: 'product'},
          ],
          required: true,
        },
      ],
    },
  ]),
  selectedProductCategories: ['none'],
};

describe('createProductFeedApiPayload', () => {
  it('should create proper atributes for Estimated method', () => {
    const payload = createProductFeedApiPayload({
      ...allDetailsFromState,
      shippingSetup: 'estimate',
    });

    expect(payload).toEqual({
      autoImportTaxSettings: false,
      shippingSetup: 'estimate',
      targetCountries: ['FR', 'IT'],
      estimateCarriers: [],
      attributeMapping: {
        description: [
          {ids: ['description_short'], type: 'product'},
          {ids: ['description'], type: 'product'},
        ],
        gtin: [],
        mpn: [{ids: ['mpn'], type: 'product'}],
        brand: [{ids: ['manufacturer'], type: 'product'}],
      },
      selectedProductCategories: ['none'],
    });
  });

  it('should create proper atributes for Import method', () => {
    const payload = createProductFeedApiPayload({
      ...allDetailsFromState,
      shippingSetup: 'import',
    });

    expect(payload).toEqual({
      autoImportTaxSettings: false,
      shippingSetup: 'import',
      targetCountries: ['FR', 'IT'],
      shippingSettings: [
        {
          collection: 'carriers',
          id: '189',
          properties: {
            id_carrier: '273',
            id_reference: '189',
            name: 'GLS Chez vous ++',
            carrier_taxes_rates_group_id: '1',
            url: 'https://gls-group.eu/FR/fr/suivi-colis?match=@',
            active: true,
            deleted: false,
            shipping_handling: 0,
            free_shipping_starts_at_price: 0,
            free_shipping_starts_at_weight: 0,
            disable_carrier_when_out_of_range: true,
            is_module: true,
            is_free: false,
            shipping_external: true,
            need_range: true,
            external_module_name: 'nkmgls',
            max_width: 0,
            max_height: 0,
            max_depth: 0,
            max_weight: 129,
            grade: 0,
            delay:
              'Vous êtes prévenus par mail et SMS de la date et du créneau horaire de livraison.',
            currency: 'EUR',
            weight_unit: 'kg',
            country_ids: 'FR,MC',
          },
        },
      ],
      additionalShippingSettings: {
        deliveryDetails: [
          {
            deliveryType: 'delivery',
            minHandlingTimeInDays: 0,
            maxHandlingTimeInDays: 0,
            minTransitTimeInDays: 1,
            maxTransitTimeInDays: 3,
            enabledCarrier: true,
            country: 'FR',
            delay:
              'Vous êtes prévenus par mail et SMS de la date et du créneau horaire de livraison.',
            name: 'Chez vous',
            carrierId: '189',
          },
        ],
      },
      attributeMapping: {
        description: [
          {ids: ['description_short'], type: 'product'},
          {ids: ['description'], type: 'product'},
        ],
        gtin: [],
        mpn: [{ids: ['mpn'], type: 'product'}],
        brand: [{ids: ['manufacturer'], type: 'product'}],
      },
      selectedProductCategories: ['none'],
    });
  });

  it('should filter unecessary carrier details', () => {
    const productFeedSettings = cloneDeep(allDetailsFromState);
    productFeedSettings.targetCountries = ['BE'];
    // Disable all carriers except #219 & #191
    productFeedSettings.shippingSettings = shippingPhpExportWithIssues.map((
      shippingData: ShopShippingInterface,
    ) => {
      if (shippingData.collection !== ShopShippingCollectionType.CARRIERS) {
        return shippingData;
      }

      shippingData.properties.active = (['191', '219'].includes(shippingData.id));
      return shippingData;
    });

    productFeedSettings.additionalShippingSettings.deliveryDetails = [
      {
        deliveryType: 'delivery',
        minHandlingTimeInDays: 0,
        maxHandlingTimeInDays: 0,
        minTransitTimeInDays: 1,
        maxTransitTimeInDays: 3,
        enabledCarrier: true,
        country: 'BE',
        delay:
          'Bla bla bla',
        name: 'Some carrier #1',
        carrierId: '191',
      },
      {
        deliveryType: 'delivery',
        minHandlingTimeInDays: 0,
        maxHandlingTimeInDays: 0,
        minTransitTimeInDays: 1,
        maxTransitTimeInDays: 3,
        enabledCarrier: true,
        country: 'BE',
        delay:
          'Bla bla bla',
        name: 'Some carrier #2',
        carrierId: '219',
      },
    ];
    const payload = createProductFeedApiPayload({
      ...productFeedSettings,
      shippingSetup: 'import',
    });

    expect(payload).toEqual({
      autoImportTaxSettings: false,
      shippingSetup: 'import',
      targetCountries: ['BE'],
      shippingSettings: [
        {
          collection: ShopShippingCollectionType.CARRIERS,
          id: '191',
          properties: {
            id_carrier: '285',
            id_reference: '191',
            name: 'Seur',
            carrier_taxes_rates_group_id: '0',
            url: 'https://www.seur.com/livetracking/pages/seguimiento-online-busqueda.do?faces-Redirect%20=true&segOnlineIdioma=es',
            active: true,
            deleted: false,
            shipping_handling: 0,
            free_shipping_starts_at_price: 0,
            free_shipping_starts_at_weight: 0,
            disable_carrier_when_out_of_range: false,
            is_module: true,
            is_free: false,
            shipping_external: true,
            need_range: true,
            external_module_name: 'seur',
            max_width: 0,
            max_height: 0,
            max_depth: 0,
            max_weight: 0,
            grade: 1,
            delay: '24/48 Horas',
            currency: 'EUR',
            weight_unit: 'kg',
            country_ids: '',
          },
        },
        {
          collection: ShopShippingCollectionType.CARRIERS,
          id: '219',
          properties: {
            id_carrier: '270',
            id_reference: '219',
            name: 'Seur Internacional',
            carrier_taxes_rates_group_id: '0',
            url: 'https://www.seur.com/livetracking/pages/seguimiento-online-busqueda.do?faces-redirect=true&segOnlineIdioma=es',
            active: true,
            deleted: false,
            shipping_handling: 0,
            free_shipping_starts_at_price: 0,
            free_shipping_starts_at_weight: 0,
            disable_carrier_when_out_of_range: false,
            is_module: true,
            is_free: false,
            shipping_external: true,
            need_range: true,
            external_module_name: 'seur',
            max_width: 0,
            max_height: 0,
            max_depth: 0,
            max_weight: 0,
            grade: 1,
            delay: '3-4 d\u00edas',
            currency: 'EUR',
            weight_unit: 'kg',
            country_ids: 'DE,AT,BE,ES,FR,IT,LU,NL,SE,PT',
          },
        },
        {
          collection: ShopShippingCollectionType.CARRIER_DETAILS,
          id: '219-1-1-438',
          properties: {
            id_reference: '219',
            id_carrier_detail: '438',
            shipping_method: 'range_price',
            delimiter1: 0,
            delimiter2: 999999,
            country_ids: 'DE,AT,BE,ES,FR,IT,LU,NL,SE',
            state_ids:
              'AG,AL,AN,AO,AR,AP,AT,AV,BA,BT,BL,BN,BG,BI,BO,BZ,BS,BR,CA,CL,CB,CI,CE,CT,CZ,CH,CO,CS,CR,KR,CN,EN,FM,FE,FI,FG,FC,FR,GE,GO,GR,IM,IS,AQ,SP,LT,LE,LC,LI,LO,LU,MC,MN,MS,MT,VS,ME,MI,MO,MB,NA,NO,NU,OG,OT,PR,PD,PA,PR,PV,PG,PU,PE,PC,PI,PT,PN,PZ,PO,RG,RA,RC,RE,RI,RN,RM,SV,SA,SS,SV,SI,SR,SO,TA,TE,TR,TO,TP,TN,TV,TS,UD,VA,VE,VB,VC,VR,VV,VI,VT,DE-BW,DE-BY,DE-BE,DE-BB,DE-HB,DE-HH,DE-HE,DE-MV,DE-NI,DE-NW,DE-RP,DE-SL,DE-SN,DE-ST,DE-SH,DE-TH,DE-DE,FR-01,FR-02,FR-03,FR-04,FR-05,FR-06,FR-07,FR-08,FR-09,FR-10,FR-11,FR-12,FR-67,FR-13,FR-14,FR-15,FR-16,FR-17,FR-18,FR-19,FR-2A,FR-2B,FR-21,FR-22,FR-23,FR-79,FR-24,FR-25,FR-26,FR-91,FR-27,FR-28,FR-29,FR-30,FR-32,FR-33,FR-GP,FR-31,FR-43,FR-52,FR-70,FR-74,FR-65,FR-87,FR-68,FR-92,FR-34,FR-35,FR-36,FR-37,FR-38,FR-39,FR-40,FR-42,FR-44,FR-45,FR-41,FR-46,FR-47,FR-48,FR-49,FR-50,FR-51,FR-53,FR-YT,FR-54,FR-55,FR-56,FR-57,FR-58,FR-59,FR-60,FR-61,FR-75,FR-62,FR-63,FR-64,FR-66,FR-RE,FR-69,FR-71,FR-72,FR-73,FR-77,FR-76,FR-93,FR-80,FR-81,FR-82,FR-90,FR-94,FR-95,FR-83,FR-84,FR-85,FR-86,FR-88,FR-89,FR-78',
            price: 18,
          },
        },
      ],
      additionalShippingSettings: {
        deliveryDetails: [
          {
            deliveryType: 'delivery',
            minHandlingTimeInDays: 0,
            maxHandlingTimeInDays: 0,
            minTransitTimeInDays: 1,
            maxTransitTimeInDays: 3,
            enabledCarrier: true,
            country: 'BE',
            delay:
              'Bla bla bla',
            name: 'Some carrier #1',
            carrierId: '191',
          },
          {
            deliveryType: 'delivery',
            minHandlingTimeInDays: 0,
            maxHandlingTimeInDays: 0,
            minTransitTimeInDays: 1,
            maxTransitTimeInDays: 3,
            enabledCarrier: true,
            country: 'BE',
            delay:
              'Bla bla bla',
            name: 'Some carrier #2',
            carrierId: '219',
          },
        ],
      },
      attributeMapping: {
        description: [
          {ids: ['description_short'], type: 'product'},
          {ids: ['description'], type: 'product'},
        ],
        gtin: [],
        mpn: [{ids: ['mpn'], type: 'product'}],
        brand: [{ids: ['manufacturer'], type: 'product'}],
      },
      selectedProductCategories: ['none'],
    });
  });
});

describe('Product Feed actions', () => {
  const fetchMock = createFetchMock(vi);
  fetchMock.enableMocks();
  initOnboardingClient({
    apiUrl: 'http://perdu.com',
    token: 'token',
  });

  describe(ActionsTypes.REQUEST_REPORTING_PRODUCTS_BY_STATUS_LIST, () => {
    it('loads & returns the disapproved products', async () => {
      fetchMock.resetMocks();
      fetchMock.mockResponse(JSON.stringify({...productValidationListMock}));

      const commit = vi.fn();
      const getters = {
        GET_PRODUCTS_VALIDATION_PAGE_SIZE: 100,
      };

      const payload = {
        status: ProductStatus.Disapproved,
        limit: 100,
      };

      const result = await actions[ActionsTypes.REQUEST_REPORTING_PRODUCTS_BY_STATUS_LIST](
        {
          commit,
          getters,
        },
        payload,
      );

      expect(commit).toHaveBeenCalledTimes(3);
      expect(result).toEqual(productValidationListMock.results);
    });

    it('resets the products list when the number of products to load per page changes', async () => {
      fetchMock.resetMocks();
      fetchMock.mockResponse(JSON.stringify({...productValidationListMock}));

      const commit = vi.fn();
      const getters = {
        GET_PRODUCTS_VALIDATION_PAGE_SIZE: 100,
      };

      const payload = {
        status: ProductStatus.Disapproved,
        limit: 50,
      };

      const result = await actions[ActionsTypes.REQUEST_REPORTING_PRODUCTS_BY_STATUS_LIST](
        {
          commit,
          getters,
        },
        payload,
      );

      expect(commit).toHaveBeenCalledTimes(6);
      expect(result).toEqual(productValidationListMock.results);
    });
  });

  describe(ActionsTypes.SEND_PRODUCT_FEED_SETTINGS, () => {
    const context = (commit) => ({
      state: cloneDeep(productFeedIsConfigured),
      rootState: {
        app: {
          psxMktgWithGoogleShopCurrency: {isoCode: 'EUR'},
          psxMktgWithGoogleLanguages: ['en'],
        },
      },
      getters: {
        GET_PRODUCT_CATEGORIES_SELECTED: [],
      },
      commit,
      dispatch: vi.fn(),
    });

    beforeEach(() => {
      fetchMock.resetMocks();
      vi.spyOn(console, 'error').mockImplementation(() => {});
    });

    it('stores the reason when two carriers have the same name for one country', async () => {
      fetchMock.mockResponseOnce(JSON.stringify({
        statusCode: 400,
        code: 'DUPLICATE_SHIPPING_SERVICE_NAME',
        message: 'Two of your carriers have the same name for the same country.',
        duplicates: ['My carrier GB'],
      }), {status: 400, statusText: 'Bad Request'});
      const commit = vi.fn();

      await actions[ActionsTypes.SEND_PRODUCT_FEED_SETTINGS](context(commit));

      expect(commit).toHaveBeenCalledWith('API_ERROR', true);
      expect(commit).toHaveBeenLastCalledWith('SET_DUPLICATE_SHIPPING_SERVICE_NAMES', ['My carrier GB']);
      expect(commit).not.toHaveBeenCalledWith('TOGGLE_CONFIGURATION_FINISHED', true);
      expect(fetchMock).toHaveBeenCalledTimes(1);
    });

    it('stores no reason for other API errors', async () => {
      fetchMock.mockResponseOnce('Internal Server Error', {status: 500, statusText: 'Internal Server Error'});
      const commit = vi.fn();

      await actions[ActionsTypes.SEND_PRODUCT_FEED_SETTINGS](context(commit));

      const reasons = commit.mock.calls.filter(([type]) => type === 'SET_DUPLICATE_SHIPPING_SERVICE_NAMES');
      expect(reasons).toEqual([]);
      expect(commit).toHaveBeenLastCalledWith('API_ERROR', true);
    });

    const sentBody = () => JSON.parse(fetchMock.mock.calls[0][1].body);
    const withSendableCarrier = (ctx) => {
      ctx.state.settings.deliveryDetails = [{
        enabledCarrier: true,
        carrierId: '1',
        country: 'FR',
        name: 'Carrier 1',
        delay: 'Next day',
        deliveryType: DeliveryType.DELIVERY,
        minTransitTimeInDays: 1,
        maxTransitTimeInDays: 2,
        minHandlingTimeInDays: 0,
        maxHandlingTimeInDays: 1,
      }];
      return ctx;
    };

    it('loads the shop carriers before saving when the edit did not start at a shipping step', async () => {
      fetchMock.mockResponse(JSON.stringify({}));
      const loaded = withSendableCarrier(context(vi.fn()));
      await actions[ActionsTypes.SEND_PRODUCT_FEED_SETTINGS](loaded);
      const expectedCarriers = sentBody().shippingSettings;
      expect(expectedCarriers.length).toBeGreaterThan(0);

      fetchMock.resetMocks();
      fetchMock.mockResponse(JSON.stringify({}));
      const fromLaterStep = withSendableCarrier(context(vi.fn()));
      const shopCarriers = fromLaterStep.state.settings.shippingSettings;
      fromLaterStep.state.settings.shippingSettings = [];
      fromLaterStep.dispatch.mockImplementation(async (type) => {
        if (type === ActionsTypes.GET_SHOP_SHIPPING_SETTINGS) {
          fromLaterStep.state.settings.shippingSettings = shopCarriers;
        }
      });

      await actions[ActionsTypes.SEND_PRODUCT_FEED_SETTINGS](fromLaterStep);

      expect(fromLaterStep.dispatch).toHaveBeenCalledWith(ActionsTypes.GET_SHOP_SHIPPING_SETTINGS);
      expect(sentBody().shippingSettings).toEqual(expectedCarriers);
    });

    it('does not reload the shop carriers when they are already loaded', async () => {
      fetchMock.mockResponse(JSON.stringify({}));
      const loaded = context(vi.fn());

      await actions[ActionsTypes.SEND_PRODUCT_FEED_SETTINGS](loaded);

      expect(loaded.dispatch).not.toHaveBeenCalled();
    });

    it('does not load the shop carriers for estimated shipping', async () => {
      fetchMock.mockResponse(JSON.stringify({}));
      const estimate = {
        ...context(vi.fn()),
        state: cloneDeep(productFeedEstimateConfigured),
      };
      estimate.state.settings.shippingSettings = [];

      await actions[ActionsTypes.SEND_PRODUCT_FEED_SETTINGS](estimate);

      expect(estimate.dispatch).not.toHaveBeenCalled();
    });

    it('clears the previous reason when saving again', async () => {
      fetchMock.mockResponse(JSON.stringify({}));
      const commit = vi.fn();

      await actions[ActionsTypes.SEND_PRODUCT_FEED_SETTINGS](context(commit));

      expect(commit).toHaveBeenNthCalledWith(1, 'API_ERROR', false);
      expect(commit).toHaveBeenCalledWith('TOGGLE_CONFIGURATION_FINISHED', true);
    });
  });
});
