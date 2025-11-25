const http = require('http');

http.createServer((req, res) => {
    if (req.url == "/" && req.method == "GET") {
        res.writeHead(200, { "Content-Type": "text/html" });
        res.write(`
            <form action="/submit" method="post">
                <input type="text" placeholder="Enter name" name="username" />
                <input type="password" placeholder="Enter password" name="password" />
                <button>Submit</button>
            </form>
        `);
        res.end();
    }
    else if (req.url == "/submit" && req.method == "POST") {
        // We are not processing data, just showing alert and redirect
        res.writeHead(200, { "Content-Type": "text/html" });
        res.write(`
            <script>
                alert("Form Submitted!");
                window.location = "/";
            </script>
        `);
        res.end();
    }
}).listen(3500, () => {
    console.log("Server running on http://localhost:3500");
});
