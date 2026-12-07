/**
 * Search landing pages from the OpsVera SEO plan (3 Dec 2026): two service pages
 * and the first two town pages. Plain JS (no imports): scripts/seo-build.mjs reads
 * it too, for the FAQ and Service structured data.
 *
 * Only client-confirmed facts are used: 7 trucks, 3 and 5 ton, with tailgate lifts;
 * base terminal in Nanaimo; established 2024; daily Island runs Victoria to Campbell
 * River and Port Alberni; a daily Lower Mainland run via Duke Point – Tsawwassen;
 * phones Mon–Fri 8 am–8 pm; deliveries 7 days a week by booking; quote-based pricing.
 * Facts still to come from the client (tailgate weight limits, pallets per truck,
 * mainland cities, ferry-run cut-off, pickup days by town) are answered with
 * "ask dispatch" until they are confirmed: never guess them.
 * Distances are approximate road distances, from the same figures as the Coverage page.
 */

export const landingPages = [
  {
    path: '/tailgate-delivery',
    icon: 'lift',
    eyebrow: 'Tailgate delivery',
    title: 'Tailgate Delivery on Vancouver Island',
    subtitle: 'No loading dock or forklift needed',
    intro:
      'EagleWing Express delivers pallets and heavy items to homes, job sites and shops across Vancouver Island with 3 and 5 ton trucks that carry tailgate lifts. We lower your freight to the ground, so nobody has to unload it by hand.',
    service: { name: 'Tailgate delivery', areaServed: ['Vancouver Island, BC', 'Lower Mainland, BC'] },
    sections: [
      {
        heading: 'What is tailgate delivery?',
        paras: [
          'A tailgate lift (also called a liftgate or power tailgate) is a powered platform at the back of the truck. Your freight is moved onto the platform, the platform lowers it to ground level, and it is moved off with a pallet jack or hand truck.',
          'It does the job of the loading dock and forklift that a warehouse or freight terminal would use. That means a pallet or a heavy item can be delivered to a driveway, a job site or a shop entrance that has neither.',
        ],
      },
      {
        heading: 'Who uses tailgate delivery',
        list: [
          'Homes: furniture, appliances and other heavy items bought for the house, lowered to the ground at your driveway.',
          'Job sites: building materials, tools and supplies on pallets, delivered where there is no dock or forklift on site.',
          'Shops and offices without a dock: retail restocks, fixtures and supplies for businesses on a main street or in a strip mall.',
          'Businesses shipping to any of the above: suppliers who need their goods delivered to customers that have no way to unload a truck.',
        ],
      },
      {
        heading: 'Our tailgate trucks',
        paras: [
          'EagleWing Express runs seven trucks on Vancouver Island, in 3 ton and 5 ton sizes, and our 3 and 5 ton trucks carry tailgate lifts. Tailgate delivery is our specialty, not an add-on.',
          'What a tailgate can lift depends on the truck and on the size and shape of what you are shipping. Tell us the weight and dimensions when you book, and dispatch will confirm the right truck before pickup.',
        ],
      },
      {
        heading: 'Where we deliver',
        paras: [
          'Our base terminal is in Nanaimo. We run daily between Victoria and Campbell River, with service west to Port Alberni, and every day across to the Lower Mainland on the Duke Point – Tsawwassen ferry.',
        ],
        links: [
          { label: 'See our coverage area', to: '/coverage' },
          { label: 'Nanaimo to Vancouver freight', to: '/mainland-freight' },
        ],
      },
      {
        heading: 'How to book a tailgate delivery',
        steps: [
          'Request a quote online or call dispatch. Give the pickup and delivery addresses, what is being shipped, the number of pieces, and the approximate weight and size.',
          'Say that you need tailgate delivery, and tell us about the delivery spot: steps, slopes, gravel or soft ground all affect how far freight can be moved once it is on the ground.',
          'We confirm your price and pickup. Every price is quoted before anything moves.',
          'On delivery day the freight is lowered to the ground at the delivery point. Please have someone there to receive it.',
        ],
        paras: ['Phones are answered Monday to Friday, 8 am to 8 pm, and deliveries can be booked any day of the week.'],
      },
    ],
    faqs: [
      {
        q: 'Do I need a loading dock or forklift for tailgate delivery?',
        a: 'No. The tailgate lift lowers your freight from the truck to the ground, so you do not need a loading dock or a forklift.',
      },
      {
        q: 'Which trucks have tailgate lifts?',
        a: 'Our 3 ton and 5 ton trucks carry tailgate lifts. Tell us you need tailgate delivery when you book, and dispatch will send the right truck.',
      },
      {
        q: 'How heavy can a tailgate delivery be?',
        a: 'It depends on the truck and on the size and shape of the item. Give us the weight and dimensions when you book, and dispatch will confirm it can be lifted before pickup.',
      },
      {
        q: 'Where do you leave the freight?',
        a: 'We lower it to the ground at the delivery point. If it needs to go further than that, mention it when you book so dispatch can confirm what is possible.',
      },
      {
        q: 'Does tailgate delivery cost extra?',
        a: 'Every shipment is quoted individually, based on distance, size, weight and any special handling such as tailgate lowering. You get the full price before anything moves.',
      },
    ],
    related: [
      { label: 'Nanaimo to Vancouver freight', to: '/mainland-freight' },
      { label: 'Freight delivery in Nanaimo', to: '/freight/nanaimo' },
      { label: 'Freight delivery in Victoria', to: '/freight/victoria' },
    ],
  },

  {
    path: '/mainland-freight',
    icon: 'ship',
    eyebrow: 'Mainland freight',
    title: 'Nanaimo to Vancouver Freight, Every Day',
    subtitle: 'Vancouver Island to the Lower Mainland via Duke Point – Tsawwassen',
    intro:
      'EagleWing Express runs freight between Vancouver Island and the Lower Mainland every day. Our daily Nanaimo to Vancouver freight run crosses on the Duke Point – Tsawwassen ferry, with 3 and 5 ton tailgate trucks for businesses and homes.',
    service: { name: 'Vancouver Island to Lower Mainland freight', areaServed: ['Vancouver Island, BC', 'Lower Mainland, BC'] },
    sections: [
      {
        heading: 'One run, every day',
        paras: [
          'Every day we run freight across the Strait of Georgia between our base terminal in Nanaimo and the Lower Mainland. The crossing uses the Duke Point – Tsawwassen ferry: Duke Point is just south of Nanaimo, and Tsawwassen is in Delta, south of Vancouver.',
          'Because the run goes every day, you do not have to wait for a weekly truck or collect enough freight for a full load before you ship.',
        ],
      },
      {
        heading: 'From anywhere on our Island network',
        paras: [
          'We serve eight Island communities, from Victoria up to Campbell River and west to Port Alberni. Tell us your pickup town when you book, and dispatch will confirm how your shipment connects to the mainland run.',
        ],
        links: [{ label: 'See our coverage area', to: '/coverage' }],
      },
      {
        heading: 'Where we deliver on the mainland',
        paras: [
          'Lower Mainland delivery points are confirmed for each shipment. Ask dispatch whether we reach your city: call us, or put the address on the quote form and we will tell you before you book.',
        ],
      },
      {
        heading: 'What we carry',
        list: [
          'Parcels and boxes: business parcels, retail orders, parts and supplies.',
          'Pallets and LTL: from a single pallet to several, paying only for the space your shipment needs.',
          'Full loads: a dedicated truck for your load only.',
          'Heavy items for homes and job sites: delivered with a tailgate lift, so no dock or forklift is needed.',
        ],
      },
      {
        heading: 'Booking and timing',
        paras: [
          'Book by phone Monday to Friday, 8 am to 8 pm, or send the quote form at any time. Deliveries run seven days a week by booking. Ask dispatch for the cut-off time for the next run when you book.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Do you run between Vancouver Island and the mainland every day?',
        a: 'Yes. We run a daily freight run between Vancouver Island and the Lower Mainland on the Duke Point – Tsawwassen ferry.',
      },
      {
        q: 'Which Lower Mainland cities do you deliver to?',
        a: 'Mainland delivery points are confirmed for each shipment. Ask dispatch, or put the delivery address on the quote form, and we will confirm before you book.',
      },
      {
        q: 'Can you pick up on the mainland and deliver to the Island?',
        a: 'Our daily run moves freight between the Island and the Lower Mainland. Give us both addresses when you book and dispatch will confirm the pickup.',
      },
      {
        q: 'Is there a cut-off time for the daily run?',
        a: 'Ask dispatch for the cut-off for the next run when you book. The earlier you book, the easier it is to get your freight on the run you want.',
      },
      {
        q: 'How much does it cost to ship freight from Nanaimo to Vancouver?',
        a: 'Every shipment is quoted individually, based on distance, size, weight and any special handling. Quotes are free and you get your price before anything moves.',
      },
    ],
    related: [
      { label: 'Tailgate delivery', to: '/tailgate-delivery' },
      { label: 'Freight delivery in Nanaimo', to: '/freight/nanaimo' },
      { label: 'Freight delivery in Victoria', to: '/freight/victoria' },
    ],
  },

  {
    path: '/freight/nanaimo',
    town: 'Nanaimo',
    icon: 'pin',
    eyebrow: 'Nanaimo',
    crumbs: [{ label: 'Coverage', to: '/coverage' }],
    title: 'Nanaimo Freight Delivery',
    subtitle: 'From our base terminal in the Harbour City',
    intro:
      'Nanaimo is home base for EagleWing Express. Our base terminal is here, our daily Island runs pass through, and our daily run to the Lower Mainland crosses from Duke Point, just south of the city.',
    service: { name: 'Freight delivery in Nanaimo', areaServed: ['Nanaimo, BC'] },
    sections: [
      {
        heading: 'Nanaimo is our home base',
        paras: [
          'EagleWing Express Ltd. was established in 2024 by owner Gurkirat Jawanda, with its base terminal in Nanaimo. Our seven 3 ton and 5 ton trucks carry tailgate lifts and run daily across the Island and to the mainland.',
        ],
      },
      {
        heading: 'Connected in every direction',
        paras: [
          'Nanaimo sits where the Trans-Canada Highway (Hwy 1) from Victoria meets the Inland Island Highway (Hwy 19) north to Parksville, Courtenay and Campbell River. That puts it in the middle of our Island network:',
        ],
        list: [
          'South to Victoria: about 110 km on Hwy 1, through Ladysmith and Duncan.',
          'North to Campbell River: about 155 km on Hwy 19, through Parksville and Courtenay.',
          'West to Port Alberni: about 85 km, branching onto Hwy 4 at Parksville.',
          'Across to the Lower Mainland: daily on the Duke Point – Tsawwassen ferry.',
        ],
      },
      {
        heading: 'What we deliver in Nanaimo',
        list: [
          'Tailgate delivery to homes, job sites and shops without a loading dock or forklift.',
          'Pallet and LTL freight, from a single pallet to several.',
          'Business and commercial deliveries: retail restocks, job-site materials, office and trade deliveries.',
          'Residential delivery, with tailgate lowering to the ground.',
          'Express delivery for time-sensitive shipments, and full loads with a dedicated truck.',
        ],
        links: [
          { label: 'Tailgate delivery', to: '/tailgate-delivery' },
          { label: 'Nanaimo to Vancouver freight', to: '/mainland-freight' },
        ],
      },
    ],
    faqs: [
      {
        q: 'Where is EagleWing Express based?',
        a: 'Our base terminal is in Nanaimo, on Vancouver Island, BC. Pickups and deliveries are arranged by phone, email or the quote form.',
      },
      {
        q: 'Do you deliver within Nanaimo?',
        a: 'Yes. Nanaimo is one of the eight Island communities we serve, along with Victoria, Duncan, Ladysmith, Parksville, Port Alberni, Courtenay and Campbell River.',
      },
      {
        q: 'Can you ship freight from Nanaimo to Vancouver?',
        a: 'Yes. We run freight between Vancouver Island and the Lower Mainland every day on the Duke Point – Tsawwassen ferry. Ask dispatch whether we reach your mainland city.',
      },
      {
        q: 'Can you ship from Nanaimo to Victoria or Campbell River?',
        a: 'Yes. Our daily Island runs go between Victoria and Campbell River, through Nanaimo, with service west to Port Alberni.',
      },
    ],
    related: [
      { label: 'Freight delivery in Victoria', to: '/freight/victoria' },
      { label: 'Tailgate delivery', to: '/tailgate-delivery' },
      { label: 'Nanaimo to Vancouver freight', to: '/mainland-freight' },
    ],
  },

  {
    path: '/freight/victoria',
    town: 'Victoria',
    icon: 'pin',
    eyebrow: 'Victoria',
    crumbs: [{ label: 'Coverage', to: '/coverage' }],
    title: 'Victoria Freight Delivery',
    subtitle: 'Daily runs between the Capital Region and up-Island',
    intro:
      'EagleWing Express moves freight between Victoria and the rest of Vancouver Island every day. Our daily Island runs reach from Victoria up to Campbell River, with service west to Port Alberni, using 3 and 5 ton trucks with tailgate lifts.',
    service: { name: 'Freight delivery in Victoria', areaServed: ['Victoria, BC'] },
    sections: [
      {
        heading: 'Victoria to Nanaimo, every day',
        paras: [
          'Victoria is at the southern end of our Island network. From here the run follows the Trans-Canada Highway (Hwy 1) over the Malahat to Duncan and Ladysmith, and on to our base terminal in Nanaimo, about 110 km north.',
          'From Nanaimo the network continues north on Hwy 19 to Parksville, Courtenay and Campbell River, and west on Hwy 4 to Port Alberni.',
        ],
        links: [{ label: 'See our coverage area', to: '/coverage' }],
      },
      {
        heading: 'Victoria to the Lower Mainland',
        paras: [
          'Our daily mainland run crosses on the Duke Point – Tsawwassen ferry from Nanaimo. Tell us you are shipping from Victoria when you book, and dispatch will confirm how your shipment connects to the mainland run.',
        ],
        links: [{ label: 'Nanaimo to Vancouver freight', to: '/mainland-freight' }],
      },
      {
        heading: 'What we deliver in Victoria',
        list: [
          'Tailgate delivery to homes, job sites and shops without a loading dock or forklift.',
          'Pallet and LTL freight, from a single pallet to several.',
          'Business and commercial deliveries: retail restocks, job-site materials, office and trade deliveries.',
          'Residential delivery, with tailgate lowering to the ground.',
          'Express delivery for time-sensitive shipments, and full loads with a dedicated truck.',
        ],
        links: [{ label: 'Tailgate delivery', to: '/tailgate-delivery' }],
      },
    ],
    faqs: [
      {
        q: 'Do you deliver in Victoria?',
        a: 'Yes. Victoria is one of the eight Island communities we serve. Deliveries run seven days a week by booking.',
      },
      {
        q: 'Can you ship freight from Victoria to Nanaimo?',
        a: 'Yes. Our daily Island runs go between Victoria and Campbell River, through Nanaimo, about 110 km north of Victoria on Hwy 1.',
      },
      {
        q: 'Can you ship freight from Victoria to Vancouver?',
        a: 'Our daily mainland run crosses from Nanaimo on the Duke Point – Tsawwassen ferry. Ask dispatch how your Victoria shipment connects to it, and whether we reach your mainland city.',
      },
      {
        q: 'Do you offer tailgate delivery in Victoria?',
        a: 'Yes. Our 3 and 5 ton trucks carry tailgate lifts, so pallets and heavy items can be lowered to the ground where there is no dock or forklift.',
      },
    ],
    related: [
      { label: 'Freight delivery in Nanaimo', to: '/freight/nanaimo' },
      { label: 'Tailgate delivery', to: '/tailgate-delivery' },
      { label: 'Nanaimo to Vancouver freight', to: '/mainland-freight' },
    ],
  },
]

export const landingFor = (path) => landingPages.find((p) => p.path === path)
