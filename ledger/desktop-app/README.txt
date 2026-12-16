WINDOWS APP (.exe) BANANA - Roman Urdu

Zaroorat: Node.js (https://nodejs.org) install ho.

1. Is "desktop-app" folder me Command Prompt kholo
   (folder ke address bar me cmd likh kar Enter).
   Command Prompt ko "Run as administrator" se kholna behtar hai.
2. Chalao:   npm install
3. Chalao:   npm run dist
4. Kuch minute baad "dist" folder me  Dashboard-Ledger-Setup.exe  bana hoga.
5. Is file ko double-click karo to app PC me install ho jaye gi.

Test karne ke liye (install kiye baghair):  npm start

Notes:
- App https://dashboardledger.web.app/ ko apni window me kholti hai, isliye website update ho to app khud update ho jati hai.
- Windows pehli bar "Unknown publisher" warning de sakta hai (code-signing certificate nahi hai). "More info" -> "Run anyway".
- Desktop app me Google login nahi chalta (Google embedded window block karta hai). Email + password login chalta hai.
- Agar "symlink" error aye to administrator se chalao ya Windows Settings me Developer Mode on karo.
- Bani hui .exe file bari (~80-100 MB) hoti hai. GitHub Releases par upload karo aur link install.html ke DOWNLOADS.windows me daal do.
