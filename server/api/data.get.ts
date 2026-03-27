export default defineEventHandler(() => {
  return { fetchedAt: new Date().toISOString() }
})
