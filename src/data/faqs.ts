export interface FaqItem {
  question: string
  answer: string
}

export const homeFaqs: FaqItem[] = [
  {
    question: 'What is Bhairam?',
    answer:
      'Bhairam (bhairam.in) is an early-stage interactive 3D furniture visualization and configuration platform founded by Harshal Bhairam. It helps furniture manufacturers, brands, retailers, and buyers inspect 3D furniture models, customize materials, colours, handles, and millimetre dimensions, and arrange rooms directly in a web browser.',
  },
  {
    question: 'How does the Bhairam 3D furniture configurator work?',
    answer:
      'Open any 3D-enabled piece to orbit, zoom, and inspect it from every angle in WebGL. You can switch wood or fabric materials (such as Walnut, Oak, White Lacquer, and Dark Wood), select colours and handle styles, resize width, height, and depth in millimetres, and see live INR pricing updates immediately.',
  },
  {
    question: 'Who is Bhairam built for?',
    answer:
      'Bhairam is designed for furniture manufacturers, retail showrooms, interior designers, D2C furniture brands, and online furniture stores across India and beyond that want interactive 3D spatial product visualization instead of relying solely on static catalogue images.',
  },
  {
    question: 'Can I plan a full room with multiple 3D furniture pieces?',
    answer:
      'Yes. The Bhairam 3D Room Planner lets you start from curated living room or bedroom presets or an empty studio, add multiple furniture pieces, drag and rotate items at true metre scale (millimetres divided by 1000), customize finishes, and view an estimated total room price.',
  },
  {
    question: 'Do customers need to install an app to view furniture in 3D or in their room?',
    answer:
      'No app installation or plugin is required. Both the 3D Product Viewer and 3D Room Planner run natively in modern desktop and mobile browsers, and mobile users can launch the camera-based View in Your Room overlay directly over HTTPS.',
  },
  {
    question: 'What is currently live vs. coming soon on Bhairam’s roadmap?',
    answer:
      'Phases 1 to 3 — the Interactive 3D Furniture Viewer, real-time Furniture Configuration, and Digital Furniture Showrooms — are live in the product today. Upcoming Phases 4 and 5 will add Business Product Management and AI-assisted Furniture Configuration.',
  },
]

export const shopFaqs: FaqItem[] = [
  {
    question: 'What furniture categories are included in the Bhairam catalogue?',
    answer:
      'The demo catalogue features 14 pieces across 8 furniture categories: Wardrobes, Sofas, Beds, Dining & Coffee Tables, Chairs & Benches, Storage & Bookshelves, TV Units, and Office Desks.',
  },
  {
    question: 'How is furniture pricing calculated when I change materials or sizes?',
    answer:
      'Each piece starts with a base INR price (for example, ₹24,999 for the Aalto Wardrobe or ₹42,999 for the Aria Sofa). Selecting premium wood veneers, fabrics, colours, handle hardware, or larger configurable dimensions updates the unit and total price transparently in real time.',
  },
  {
    question: 'Are all pieces in the catalogue interactive in 3D?',
    answer:
      'Thirteen of the fourteen demo furniture pieces include live interactive 3D WebGL viewing and material customization, marked with a 3D badge on each product card. Pieces without a 3D model yet still support finish configuration, cart selection, and quote enquiries.',
  },
  {
    question: 'What measurement units are used across Bhairam product listings?',
    answer:
      'All furniture dimensions are displayed in millimetres (Width × Height × Depth in mm) on product cards and detail pages, and convert accurately to metres (mm ÷ 1000) inside the 3D Room Planner.',
  },
]

export const configuratorFaqs: FaqItem[] = [
  {
    question: 'How accurate is furniture sizing inside the 3D Room Planner?',
    answer:
      'Every product uses exact millimetre dimensions from the catalogue converted at 1:1000 scale into Three.js metres. Standard presets include a 5.5m × 4.5m Modern Living room and a 4.2m × 3.8m Calm Bedroom with 2.7m ceiling height.',
  },
  {
    question: 'How do I move, rotate, or customize furniture in the room planner?',
    answer:
      'Add items from the Furniture or Products tab on the left panel, click any piece in the 3D scene to select it, drag along the floor to reposition it within room bounds, and use the right properties panel to rotate by 45° increments, duplicate, remove, or swap materials and colours.',
  },
  {
    question: 'Can I switch camera angles while planning my room?',
    answer:
      'Yes. The top toolbar provides one-click camera presets for Perspective, Front, Top (plan view), and Overview angles, along with a floor grid toggle and instant estimated INR room subtotal.',
  },
  {
    question: 'Can I share or request a quote for my planned 3D room?',
    answer:
      'You can save your layout locally in your browser, copy the room link from the toolbar, or click Enquire about room to carry all placed items and the estimated total directly into the Bhairam quote form.',
  },
]

export const roomsFaqs: FaqItem[] = [
  {
    question: 'What starter room presets are available in Bhairam?',
    answer:
      'Bhairam provides three starter layouts: Modern Living (5.5m × 4.5m with Aria Sofa, Zenith Coffee Table, and Linea TV Unit), Calm Bedroom (4.2m × 3.8m with Aura Bed and Aalto Wardrobe), and Empty Studio (5.0m × 4.0m blank room).',
  },
  {
    question: 'Can I customize a room preset after opening it in the 3D planner?',
    answer:
      'Yes. Clicking Open in planner loads the preset directly into the interactive 3D Room Planner where you can move pieces, swap finishes, add lamps, rugs, plants, or extra seating, and calculate an updated price estimate.',
  },
  {
    question: 'How do room preset dimensions compare to real apartment rooms?',
    answer:
      'Presets model typical urban apartment room footprints in metres (such as 5.5m × 4.5m for living spaces and 4.2m × 3.8m for bedrooms with 2.7m ceiling height) so clearance and circulation space feel realistic.',
  },
  {
    question: 'Can I request a quote for every piece inside a room layout?',
    answer:
      'Yes. Once you open a room preset in the 3D Room Planner, click Enquire about room in the header to pre-populate your quote request with the selected furniture items and estimated INR subtotal.',
  },
]

export const inspirationFaqs: FaqItem[] = [
  {
    question: 'How do I recreate an inspiration mood board in 3D?',
    answer:
      'Each mood board pairs specific pieces from the Bhairam catalogue — such as the Aria Sofa with the Zenith Coffee Table or the Avana Dining Table with Opus Chairs. Click through to Rooms and open a matching preset in the 3D Room Planner.',
  },
  {
    question: 'Which home and workspace areas do the mood boards cover?',
    answer:
      'The curated inspiration gallery covers four core environments: Living Room (Soft Living Corner), Bedroom (Quiet Bedroom), Dining (Dining for Six), and Home Office (Focused Work Nook).',
  },
  {
    question: 'Can I change wood tones and upholstery fabrics from these inspiration looks?',
    answer:
      'Yes. Every featured piece supports real-time material and colour swapping — including Oak, Walnut, White Lacquer, Dark Wood, and Grey, Beige, or Navy performance fabrics — directly in the 3D viewer and room planner.',
  },
]

export const enquiryFaqs: FaqItem[] = [
  {
    question: 'What details are automatically attached to my quote enquiry?',
    answer:
      'If you arrive from a configured product, your cart, or the 3D Room Planner, the Configuration summary panel automatically attaches your selected item names, material, colour, handle style, millimetre dimensions, and estimated INR total.',
  },
  {
    question: 'Can furniture manufacturers and retailers apply for early access here?',
    answer:
      'Yes. Furniture manufacturers, D2C brands, showrooms, and interior design studios can include their company name and requirements in the form to discuss piloting Bhairam’s 3D visualization platform.',
  },
  {
    question: 'Are enquiries stored permanently or processed online in this demo?',
    answer:
      'In this early-stage product preview, submitted enquiries are stored locally in your browser via client state with instant confirmation, ready to be connected to a production CRM or backend API.',
  },
  {
    question: 'How are product and room price estimates calculated?',
    answer:
      'Estimates combine each furniture item’s base INR price with selected material, colour, hardware handle, and millimetre dimension adjustments so buyers and B2B teams have an immediate ballpark total.',
  },
]
