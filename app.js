const express = require('express');
const app = express();

app.get('/',
    function(request, response){
        response.send('Hello World');
    }
);

app.listen(3000,
    function() {
        console.log('Server running on port 3000');
    }
);

app.get('/example',
    function(request,response){
        response.send('I am example');
        console.log('I am example');
    }
);

app.get('/example/:name',
    function(request,response){
        response.send('Hello '+request.params.name);
    }
);

app.post('/',
    function(request,response){
        response.send(request.body);
        console.log(request.body);
    }
);

app.use(
    function(req,res,next){
        console.log('The common middleware called');
        next();
    }
);