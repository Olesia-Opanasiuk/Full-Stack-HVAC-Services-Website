const http = require('http');
const dotenv = require('dotenv');

dotenv.config();

const PORT = process.env.PORT || 3001;

http.createServer((req, res) => {

    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'POST, GET, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if (req.method === 'OPTIONS') {
        res.writeHead(200);
        res.end();
        return;
    }

    if (req.method === 'POST' && req.url === '/send-order') {

        let body = '';

        req.on('data', chunk => {
            body += chunk.toString();
        });

        req.on('end', async () => {

            try {

                const data = JSON.parse(body);

                const text = `
Нова заявка

Ім'я: ${data.name}
Телефон: ${data.phone}
Коментар: ${data.comment}
`;

                const telegramResponse = await fetch(
                    `https://api.telegram.org/bot${process.env.TELEGRAM_TOKEN}/sendMessage`,
                    {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json'
                        },
                        body: JSON.stringify({
                            chat_id: process.env.TELEGRAM_CHAT_ID,
                            text
                        })
                    }
                );

                const telegramData = await telegramResponse.json();

                // console.log('Telegram response:', telegramData);

                res.writeHead(200, {
                    'Content-Type': 'application/json'
                });

                res.end(JSON.stringify({
                    success: true
                }));

            } catch (error) {

                console.error(error);

                res.writeHead(500, {
                    'Content-Type': 'application/json'
                });

                res.end(JSON.stringify({
                    success: false
                }));
            }
        });

        return;
    }

    res.writeHead(404);
    res.end();

}).listen(PORT, () => {
    console.log(`Server started on port ${PORT}`);
});

