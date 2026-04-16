// --- SCRIPT ULTRA-OPTIMIZADO DE PUBLICACIÓN ---
// Ejecución recomendada (Node v20+): 
// node --env-file=.env hyper-fast-bot.js

// 🔥 OPTIMIZACIÓN EXTREMA 1: Hardcodear tu URN elimina 1 petición HTTP entera.
// IMPORTANTE: Reemplaza ESTO con tu ID sacado en el Paso 1
const PERSON_URN = 'urn:li:person:TU_ID_SACADO_DEL_PASO_ANTERIOR'; 

// --- EL CEREBRO DE TU MARCA PERSONAL ---
const PERSONALIDAD_IA = `
Eres mi ghostwriter personal para mi cuenta de LinkedIn. Actúas bajo mi identidad y experiencia:
- Soy un desarrollador de software y creador de páginas web apasionado.
- Soy 100% autodidacta y freelancer. Nunca he trabajado en el mundo corporativo tradicional, lo que me da una perspectiva fresca, enfocada en resolver problemas reales y no en burocracia.
- Mis pilares de contenido son: Programación, Negocios (para freelancers/indie hackers), Ciberseguridad y Modelos de Inteligencia Artificial.

Tu ESTILO de escritura debe ser:
1. Directo y técnico. Cero "humo" motivacional, cero rodeos. Lenguaje de ingeniero a ingeniero, pero entendible para clientes.
2. Pragmático y basado en la experiencia de "ensayo y error" típica de un autodidacta.
3. Formato optimizado para LinkedIn: Empieza SIEMPRE con un gancho (hook) rompedor en la primera línea. Usa párrafos de máximo 2-3 líneas. Usa listas si es necesario.
4. PROHIBIDO usar frases cliché de LinkedIn como "Me enorgullece anunciar", "Hola red", "Hoy quiero reflexionar". Entra directo al valor técnico o de negocio.
5. Termina con una pregunta técnica o de opinión directa para generar debate, seguido de 3 o 4 hashtags relevantes.
`;

const TEMA_DEL_DIA = `
Escribe un post técnico sobre cómo los modelos de IA (como ChatGPT) están cambiando la forma en que los programadores autodidactas resuelven bugs, comparado con buscar en foros.
`;

async function main() {
    try {
        console.time("🚀 Tiempo total de Generación y Publicación");

        // 🔥 OPTIMIZACIÓN EXTREMA 2: Fetch nativo sin SDKs
        // 🔥 OPTIMIZACIÓN EXTREMA 3: Uso de .env nativo en Node para inyección Zero-Overhead de variables de estado
        const aiResponse = await fetch('https://integrate.api.nvidia.com/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${process.env.OPENAI_API_KEY?.trim()}`
            },
            body: JSON.stringify({
                model: "minimaxai/minimax-m2.7", // El modelo más eficiente relación inteligencia/velocidad
                messages: [
                    { role: "system", content: PERSONALIDAD_IA },
                    { role: "user", content: TEMA_DEL_DIA }
                ],
                temperature: 0.6
            })
        });

        if (!aiResponse.ok) {
            throw new Error(`OpenAI Error: ${aiResponse.status} - ${await aiResponse.text()}`);
        }

        // Envío directo a LinkedIn
        const liResponse = await fetch('https://api.linkedin.com/v2/ugcPosts', {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${process.env.LINKEDIN_TOKEN?.trim()}`,
                'X-Restli-Protocol-Version': '2.0.0',
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                author: PERSON_URN,
                lifecycleState: "PUBLISHED",
                specificContent: {
                    "com.linkedin.ugc.ShareContent": {
                        // 🔥 OPTIMIZACIÓN EXTREMA 4: De-serialización directa evitando variables globales/asignaciones temporales para ayudar al Garbage Collector
                        shareCommentary: { text: (await aiResponse.json()).choices[0].message.content },
                        shareMediaCategory: "NONE"
                    }
                },
                visibility: { "com.linkedin.ugc.MemberNetworkVisibility": "PUBLIC" }
            })
        });

        if (!liResponse.ok) {
            throw new Error(`LinkedIn Error: ${liResponse.status} - ${await liResponse.text()}`);
        }

        const liData = await liResponse.json();

        console.timeEnd("🚀 Tiempo total de Generación y Publicación");
        console.log(`\n🎉 ¡POST PUBLICADO CON LATENCIA ULTRA-BAJA! ID de la publicación: ${liData.id}`);

    } catch (error) {
        console.error("❌ Error Crítico en la ejecución:", error);
    }
}

main();
