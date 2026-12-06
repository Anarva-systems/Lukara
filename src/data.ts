export type CategoryId = 'coords' | 'knitwear' | 'shirts' | 'ethnic' | 'outerwear'

export type Category = {
  id: CategoryId
  label: string
  blurb: string
  preview: string
  previewAlt: string
}

export type Look = {
  id: string
  name: string
  category: CategoryId
  image: string
  alt: string
  pos?: string
}

export const INSTAGRAM_URL = 'https://www.instagram.com/lukara_closet'
export const WEBSITE_URL = 'https://lukara.in'
export const MAPS_URL = 'https://www.google.com/maps/search/?api=1&query=AR+Mall+Surat'

export const categories: Category[] = [
  { id: 'coords', label: 'Co-ords & Dresses', blurb: 'Matching sets, waistcoats and tailored trousers', preview: 'look-13', previewAlt: 'Model in a white tweed jacket and matching dress' },
  { id: 'knitwear', label: 'Knitwear', blurb: 'Cardigans and textured pullovers', preview: 'look-12', previewAlt: 'Model in a grey ombré cable-knit pullover' },
  { id: 'shirts', label: 'Shirts & Tops', blurb: 'Embroidered, printed and sequin-trim shirts', preview: 'look-14', previewAlt: 'Model in a yellow embroidered shirt with a brown tote bag' },
  { id: 'ethnic', label: 'Ethnic Wear', blurb: 'Embroidered kurtas and printed kaftans', preview: 'store-kaftan', previewAlt: 'Yellow printed kaftan kurta on a mannequin in the store' },
  { id: 'outerwear', label: 'Outerwear', blurb: 'Puffers, tweed and textured coats', preview: 'store-knit-detail', previewAlt: 'Pink fuzzy coat beside grey tweed jackets on wooden hangers' },
]

// Order is deliberate: categories alternate so the unfiltered edit keeps its rhythm.
export const looks: Look[] = [
  { id: 'cream-waistcoat-set', name: 'Cream waistcoat & flared trousers', category: 'coords', image: 'look-05', alt: 'Model in a cream waistcoat over a shirt with flared trousers and a tote bag', pos: 'center 20%' },
  { id: 'pearl-cardigan', name: 'Pearl-button cardigan', category: 'knitwear', image: 'look-11', alt: 'Model in a pink knit cardigan with pearl buttons', pos: 'center 20%' },
  { id: 'sequin-shirt', name: 'Sequin-trim shirt', category: 'shirts', image: 'look-06', alt: 'Model in a sheer sequin-trim shirt over a white top with jeans', pos: 'center 15%' },
  { id: 'embroidered-kurta', name: 'Embroidered kurta', category: 'ethnic', image: 'store-kurti-embroidered', alt: 'Embroidered kurta on a hanger in the Lukara store', pos: 'center 45%' },
  { id: 'tweed-jacket-dress', name: 'White tweed jacket & dress', category: 'coords', image: 'look-13', alt: 'Model in a white tweed jacket and matching dress on a paved path', pos: 'center 20%' },
  { id: 'bow-cardigan', name: 'Bow-trim cardigan', category: 'knitwear', image: 'look-10', alt: 'Model in a white cardigan with black bow details', pos: 'center 20%' },
  { id: 'yellow-shirt', name: 'Embroidered yellow shirt', category: 'shirts', image: 'look-14', alt: 'Model in a yellow embroidered shirt with a brown tote bag', pos: 'center 20%' },
  { id: 'black-puffer', name: 'Black puffer jacket', category: 'outerwear', image: 'look-08', alt: 'Black hooded puffer jacket on a hanger', pos: 'center 40%' },
  { id: 'ombre-knit', name: 'Ombré knit pullover', category: 'knitwear', image: 'look-12', alt: 'Model in a grey ombré cable-knit pullover', pos: 'center 20%' },
  { id: 'lilac-pleated-set', name: 'Pleated lilac jacket set', category: 'coords', image: 'store-set-purple', alt: 'Mannequin wearing a pleated lilac jacket and matching top', pos: 'center 35%' },
  { id: 'leopard-top', name: 'Leopard-print top', category: 'shirts', image: 'look-07', alt: 'Model in a leopard-print top with black flared trousers', pos: 'center 20%' },
  { id: 'printed-kaftan', name: 'Printed kaftan kurta', category: 'ethnic', image: 'store-kaftan', alt: 'Mannequin in a yellow printed kaftan kurta with floral hem', pos: 'center 42%' },
  { id: 'blush-coord', name: 'Blush sleeveless co-ord', category: 'coords', image: 'store-coord-pink', alt: 'Mannequin in a blush sleeveless top and long skirt', pos: 'center 48%' },
  { id: 'floral-top', name: 'Floral top & wide-leg denim', category: 'shirts', image: 'look-03', alt: 'Model in a floral sleeveless top and dark wide-leg jeans', pos: 'center 25%' },
  { id: 'textured-coats', name: 'Textured coats & jackets', category: 'outerwear', image: 'store-knit-detail', alt: 'Pink fuzzy coat beside grey tweed jackets on wooden hangers', pos: 'center 35%' },
  { id: 'floral-tunic', name: 'Floral-print tunic', category: 'ethnic', image: 'store-kurti-floral', alt: 'White striped tunic with pink floral print on a hanger', pos: 'center 45%' },
]

// Posts from the client's Instagram, shown at their natural proportions.
export const instagramPosts = [
  { image: 'look-21', alt: 'Olive utility jumpsuit shown in a three-panel layout on a blush backdrop' },
  { image: 'look-20', alt: 'Quiet luxury campaign: a cream sweater and black trousers on a rail' },
  { image: 'look-19', alt: 'Striped top campaign: model in a navy top and white trousers on draped fabric' },
  { image: 'look-04', alt: 'Campaign: beige trousers with gold buttons, a tote bag and sandals, with the line “Every outfit, a moment”' },
  { image: 'look-18', alt: 'Spring campaign: model in a yellow shirt and pastel striped jeans on a pink backdrop' },
  { image: 'look-16', alt: 'Semi casual look: model in an olive cable-knit sweater and cream trousers' },
  { image: 'look-17', alt: 'Close crop of a brown knit with a quilted shoulder bag' },
  { image: 'look-09', alt: 'Lukara store interior with the line “Now open for shopping”' },
  { image: 'look-15', alt: 'Lukara storefront at night with the line “Step in. Stand out.”' },
]
