/*
  ============================================================
  כאן מוסיפים את המסרים — QUI SI AGGIUNGONO I MESSAGGI
  ============================================================
  Per aggiungere il messaggio di oggi, copia un blocco { ... },
  incollalo IN CIMA alla lista e cambia data, titolo e testo.
  - date:  "AAAA-MM-GG" (es. "2026-12-20")
  - title: titolo breve (facoltativo, si può lasciare "")
  - text:  il testo del messaggio. Le righe vuote separano i paragrafi.
  Il testo va tra apici inversi ` ... ` così si può andare a capo liberamente.
  L'ordine non conta: il sito li ordina da solo per data.
*/

window.SITE = {
  // Link di invito al gruppo WhatsApp (es. "https://chat.whatsapp.com/XXXX").
  // Se resta vuoto, il pulsante "הצטרפו לקבוצה" non viene mostrato.
  whatsappGroup: "",
  // Nome che appare in "אודות" (facoltativo)
  authorName: ""
};

window.MESSAGES = [
  {
    date: "2026-12-19",
    title: "זה היום עשה ה׳",
    text: `"זֶה הַיּוֹם עָשָׂה ה׳ נָגִילָה וְנִשְׂמְחָה בוֹ" (תהילים קיח, כד).

כל יום הוא מתנה חדשה מהבורא. נפתח אותו בתודה, בשמחה ובאמונה שהכל לטובה.

שבת שלום ובשורות טובות ❤️`
  },
  {
    date: "2026-12-18",
    title: "גם זו לטובה",
    text: `נחום איש גם זו היה אומר על כל דבר: "גַּם זוֹ לְטוֹבָה".

כשאנחנו לא מבינים את הדרך, נזכור שיש מי שמוביל אותנו באהבה.

יום מבורך לכולם 🙏`
  }
];
