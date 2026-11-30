"use strict"

if ("serviceWorker" in navigator)
{
   navigator.serviceWorker
      .register("/doctrina-catolica/sw.js")
      .then(registration => console.log(`Service worker registered successfully at: ${registration.scope}`))
      .catch(err => console.error(err))
}
else
{
   console.error("This app's service worker couldn't be installed because you're in Private Mode or your browser doesn't support service workers!")
}

document.addEventListener("keydown", key_Shortcuts)

function key_Shortcuts(keydown_Ev) {

   if (!keydown_Ev.altKey) return

   if (keydown_Ev.key === "b" || keydown_Ev.key === "B")
   {
      document.querySelector("[popovertarget=bible-toc]")?.click()
   }

   if (keydown_Ev.key === "c" || keydown_Ev.key === "C")
   {
      document.querySelector("[popovertarget=toc]")?.click()
   }

   if (keydown_Ev.key === "i" || keydown_Ev.key === "I")
   {
      document.querySelector("[popovertarget=subject-index]")?.click()
   }

   if (keydown_Ev.key === "l" || keydown_Ev.key === "L")
   {
      document.querySelector("[popovertarget=font-options]")?.click()
   }
}