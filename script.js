if ('serviceWork' in navigator){
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js')
        .then(registration => {
            console.log('Sevice Worker registered with scope:', registration.scope);
        })
        .catch(err => {
            console.log('sevice Work registration failed:', err);
        });
    });
}