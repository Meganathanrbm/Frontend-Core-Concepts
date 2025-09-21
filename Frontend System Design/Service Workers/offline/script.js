// Check if the service worker is supported by the browser
if (navigator.serviceWorker) {
  // Register the service worker
  navigator.serviceWorker
    .register("./sw.js")
    .then((res) => console.log("Service workers is registered Successfully!"))
    .catch((err) => console.log("Error Registering service worker ", err));
}
