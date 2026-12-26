/* En Cloudflare no se usa Vercel Blob: esto evita meterlo en el paquete. */
const no = () => { throw new Error('Falta la base de datos BASE') }
export { no as get, no as put }
