export default function Logo({ size = 32 }: { size?: number }) {
  const src =
    'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=' +
    encodeURIComponent(
      'round badge logo, circular green background (#8BC34A) with thick white border and thin black outline; two mango fruits (one large, one small) with green leaves; gradient red orange to yellow with soft shading; playful rounded white text Full on left and Manguito on right; blue cloud splash at bottom; small yellow star sparkles around; clean vector art, high resolution'
    ) +
    '&image_size=square_hd'

  return (
    <img
      src={src}
      alt="Full Manguito logo"
      width={size}
      height={size}
      style={{ borderRadius: '9999px', display: 'block' }}
    />
  )
}

