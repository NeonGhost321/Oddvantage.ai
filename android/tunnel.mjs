import localtunnel from "localtunnel"

const port = Number(process.env.PORT ?? 8080)
const requestedSubdomain = process.env.SUBDOMAIN ?? "odd-vantage-test"

async function openTunnel() {
  try {
    return await localtunnel({ port, subdomain: requestedSubdomain })
  } catch (error) {
    console.warn(`Subdomain "${requestedSubdomain}" unavailable; using a random URL.`)
    return await localtunnel({ port })
  }
}

const tunnel = await openTunnel()

console.log(`Public install page: ${tunnel.url}/download.html`)
console.log(`Direct APK: ${tunnel.url}/odd-vantage.apk`)
console.log("Keep this process running to keep the link live.")

tunnel.on("error", (error) => {
  console.error("Tunnel error:", error.message)
})

tunnel.on("close", () => {
  console.log("Tunnel closed.")
  process.exit(0)
})

async function shutdown() {
  try {
    await tunnel.close()
  } finally {
    process.exit(0)
  }
}

process.on("SIGINT", shutdown)
process.on("SIGTERM", shutdown)
