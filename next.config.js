/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        // Stalni QR link sa flajera (rentacarplanet.com/i/AP-0001).
        // Ruta koja kod pretvara u info stranicu partnera živi u sistemu,
        // pa se ovdje samo prosljeđuje tamo; ona vraća gosta nazad na
        // rentacarplanet.com/info/<naziv-objekta>.
        source: '/i/:code',
        destination: 'https://sistem.planetrentacar.me/i/:code',
        permanent: false,
      },
    ]
  },
}
module.exports = nextConfig
