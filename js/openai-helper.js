// EE Partner - AI Integration for Demo Chatbots
// Connessione OpenAI tramite API proxy serverless (chiave protetta lato server)

async function callAI(systemPrompt, messages) {
  try {
    const response = await fetch('/api/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        systemPrompt: systemPrompt,
        messages: messages
      })
    });

    if (!response.ok) {
      var err = {};
      try { err = await response.json(); } catch(e) {}
      throw new Error((err.error) || 'Errore API: ' + response.status);
    }

    var data = await response.json();
    return data.content;
  } catch (error) {
    console.error('AI API error:', error);
    return null;
  }
}

// Contesto condiviso Gruppo Pediatrica
var GP_CONTEXT = 'CONTESTO AZIENDALE (dati fittizi per demo):\n' +
  '- Gruppo Pediatrica: azienda italiana che produce e vende integratori alimentari, dispositivi medici e prodotti per la salute pediatrica e materna\n' +
  '- Prodotti principali e prezzi: PediVit D3 gocce vitamina D (\u20AC12,90), PediFlor probiotici bambini (\u20AC15,50), PediImmuno Plus supporto immunitario (\u20AC18,90), MammaFer ferro per mamme (\u20AC14,20), PediOmega 3 omega-3 bambini (\u20AC22,50), PediCalm Gocce calmante (\u20AC16,80), NasalPed Spray (\u20AC9,80), PediTherm termometro digitale (\u20AC24,90)\n' +
  '- Revenue totale YTD: \u20AC4,5M (+18% vs anno precedente)\n' +
  '- Canali di vendita: Farmacie (62%), Distributori (24%), Cliniche (10%), E-commerce (4%)\n' +
  '- Obiettivo strategico principale: aumentare significativamente le vendite sul sito e-commerce\n' +
  '- Regioni top: Lombardia (\u20AC1,4M, +12%), Lazio (\u20AC980K, +8%), Toscana (\u20AC480K, +15%)\n' +
  '- Regioni in calo: Emilia-Romagna (\u20AC390K, -5%), Piemonte (\u20AC560K, -2%)\n' +
  '- Valore medio ordine: \u20AC58,10 (+23% grazie a cross-selling)\n' +
  '- Revenue cross-sell generato da AI: \u20AC1,8M\n' +
  '- Tasso churn: 6,8% (-4,2pp vs anno precedente)\n' +
  '- 12.400 clienti attivi, 847 a rischio abbandono\n' +
  '- Pipeline vendite: \u20AC7,2M (142 opportunita aperte)\n' +
  '- Shelf life PediVit D3: 36 mesi a temperatura ambiente, 24 mesi in climi tropicali\n' +
  '- Policy resi: 30 giorni prodotti standard, 60 giorni dispositivi medici\n' +
  '- Sconti volume: 5% oltre 50 pezzi, 10% oltre 100 pezzi\n' +
  '- 1.680 documenti aziendali indicizzati in 12 categorie\n' +
  '\nIMPORTANTE: Tutti i dati sono completamente fittizi e simulati a scopo dimostrativo. Rispondi SEMPRE in italiano. Usa tag HTML per formattare (es. <strong>, <em>, <br>). Risposte concise ma complete, massimo 200 parole.';
