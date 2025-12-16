/////////////////////////////////////////////////////////////////////////////
//Q2

// const fs = require('fs');

// const sourceFile = './source.txt';
// const destFile = './dest.txt';

// fs.writeFileSync(sourceFile, 'Hellow world');

// console.log(`copy from ${sourceFile} to ${destFile} .`);


// const reader = fs.createReadStream(sourceFile);

// const writer = fs.createWriteStream(destFile);

// reader.pipe(writer); 

// writer.on('end', () => {
//     console.log(' complete');
//     console.log('Output Example: File  using streams');
// });

// reader.on('error', (err) => {
//     console.error( ' Error reading',err.message);
// });

// writer.on('error', (err) => {
//     console.error(' Error writing ', err.message);
// });
/////////////////////////////////////////////////
//Q3

// const fs = require('fs');
// const zlib = require('zlib'); 
// const { pipeline } = require('stream');

// const sourceFile = './data.txt';
// const destFile = './data.txt.gz';

// fs.writeFileSync(sourceFile, 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Illo ea asperiores quibusdam et? Earum hic optio nisi tempore nobis ullam voluptate aliquid nesciunt perspiciatis repellendus debitis, culpa provident libero rerum magni iste temporibus laudantium similique est aliquam architecto qui at sequi. Quis eius, reprehenderit corporis consequatur possimus iure facere veniam!');
// console.log(`Starting compression pipeline: ${sourceFile} -> ${destFile}`);

// const readableStream = fs.createReadStream(sourceFile); 
// const gzipStream = zlib.createGzip();                  
// const writableStream = fs.createWriteStream(destFile);   


// pipeline(
//     readableStream, 
//     gzipStream,   
//     writableStream,
//     (err) => {
//         if (err) {
//             console.error( err);
//         } else {
//             console.log(' succeeded!');
//             console.log(`File successfully compressed from ${sourceFile} to ${destFile}`);
            
//         }
//     }
// );

/////////////////////////////////////////////////////////
//PART 2

//Q1

// const fs = require("node:fs");
// const http = require("node:http");
// const path = require("node:path");

// let port = 3000;
// let users = [{ name: "Dalianabil", age: 30, email: 'Dalianabil@gmail.com' }];

// const server = http.createServer((req, res) => {
//     const { url, method } = req;
//     console.log({ url, method });

    
//     if (url === '/signup' && method === "POST") {
//         let data = '';

//         req.on("data", (chunk) => {
//             data += chunk;
//         });

//         req.on("end", () => {
//             try {
//                 const { name, age, email } = JSON.parse(data);

//                 if (!name || !age || !email) {
//                     res.writeHead(400, { 'content-type': "application/json" });
//                     res.write(JSON.stringify({ message: 'Missing required fields ' }));
//                     return res.end();
//                 }

//                 const checkUserExist = users.find(user => user.email === email);

//                 if (checkUserExist) {
//                     res.writeHead(409, { 'content-type': "application/json" });
//                     res.write(JSON.stringify({ message: 'Email Exists' }));
//                     res.end();
//                 } else {
//                     users.push({ name, age, email });
                    
//                     res.writeHead(201, { 'content-type': "application/json" });
//                     res.write(JSON.stringify({ message: 'User added Successfully' }));
//                     res.end();
//                 }
//             } catch (error) {
//                 res.writeHead(400, { 'content-type': "application/json" });
//                 res.write(JSON.stringify({ message: 'Invalid ' }));
//                 res.end();
//             }
//         });

//     }
    
  

// });

// function listen() {
//     return server.listen(port, () => {
//         console.log(`Server is Running on port :::: ${port}`);
//     });
// }

// listen();
 

/////////////////////////////////////////////////////////////////////////////////////////////////

//Q2

// const http = require("node:http");

// let port = 3000;
// let users = [
//     { id: 1, name: "User 1", age: 27, email: "user1@email.com" },
//     { id: 2, name: "User 2", age: 30, email: "user2@email.com" }
// ];

// const server = http.createServer((req, res) => {
//     const { url: url, method } = req;
    
//     const urlParts = url.split('/').filter(Boolean);
//     const resource = urlParts[0]; 
//     const idUser = urlParts[1];   

//     function sendResponse(statusCode, data, contentType = 'application/json') {
//         res.writeHead(statusCode, { 'Content-Type': contentType });
//         res.write(JSON.stringify(data));
//         res.end();
//     }

//     if (method === 'PATCH' && resource === 'user' && idUser) {
//         let data = '';
        
//         req.on("data", (chunk) => {
//             data += chunk;
//         });

//         req.on("end", () => {
//             let body = {};
//             try {
//                 if (data) {
//                     body = JSON.parse(data);
//                 }
//             } catch (error) {
//                 return sendResponse(400, { message: 'Invalid JSON format in request body.' });
//             }
            
//             const id = parseInt(idUser);
//             const userIndex = users.findIndex(user => user.id === id); 

//             if (userIndex === -1) {
//                 return sendResponse(404, { message: "User ID not found." });
//             }

//             users[userIndex] = {
//                 ...users[userIndex],   
//                 ...body,             
//                 ...(body.age && { age: parseInt(body.age) })
//             };

//             return sendResponse(200, { message: "User updated successfully." });
//         });
        
//         req.on("error", (err) => {
//              return sendResponse(500, { message: 'Request processing error.' });
//         });
        
//         return; 
//     }

//     return sendResponse(404, { message: "404 Not Found" }, 'text/plain');
// });


// server.listen(port, () => {
//     console.log(`Server is Running on port :::: ${port}`);
// });

/////////////////////////////////////////////////////////////////////////////////
//Q3

// const http = require("node:http");

// let port = 3000;
// let users = [
//     { id: 1, name: "User 1", age: 27, email: "user1@email.com" },
//     { id: 2, name: "User 2", age: 30, email: "user2@email.com" }
// ];

// const server = http.createServer((req, res) => {
//     const { url, method } = req;
    
//     const urlParts = url.split('/').filter(Boolean);
//     const resource = urlParts[0]; 
//     const idUser = urlParts[1];   

//     function sendResponse(statusCode, data, contentType = 'application/json') {
//         res.writeHead(statusCode, { 'Content-Type': contentType });
//         res.write(JSON.stringify(data));
//         res.end();
//     }

//     if (method === 'DELETE' && resource === 'user' && idUser) {
        
      
        
//         const id = parseInt(idUser);
        
//         const userIndex = users.findIndex(user => user.id === id);

//         if (userIndex === -1) {
//             return sendResponse(404, { message: "User ID not found." });
//         }

//         users.splice(userIndex, 1); 
//         return sendResponse(200, { message: "User deleted successfully." });
//     }

//     return sendResponse(404, { message: "404 Not Found" }, 'text/plain');
// });


// server.listen(port, () => {
//     console.log(`Server is Running on port :::: ${port}`);
// });

////////////////////////////////////////////////////////////////////////////////
//Q4

// const http = require("node:http");

// let port = 3000;
// let users = [
//     { id: 1, name: "User 1", age: 27, email: "user1@email.com" },
//     { id: 2, name: "User 2", age: 30, email: "user2@email.com" }
// ];

// const server = http.createServer((req, res) => {
//     const { url: reqUrl, method } = req;
    
//     const urlParts = reqUrl.split('/').filter(Boolean);
//     const resource = urlParts[0];
//     const idUser = urlParts[1];  

//     function sendResponse(statusCode, data, contentType = 'application/json') {
//         res.writeHead(statusCode, { 'Content-Type': contentType });
//         res.write(JSON.stringify(data));
//         res.end();
//     }

    
//     if (method === 'GET' && resource === 'user' && idUser) {
        
//         const id = parseInt(idUser); 

//         const user = users.find(user => user.id === id);

//         if (!user) {
      
//             return sendResponse(404, { message: "User not found." });
//         }

      
//         return sendResponse(200, user);
//     }
    
//     return sendResponse(404, { message: "404 Not Found or Invalid Request" }, 'text/plain');
// });


// server.listen(port, () => {
//     console.log(`Server is Running on port :::: ${port}`);
// });
///////////////////////////////////////////////////////////////////////
//PART3
//1
//هي التي تُدير المهام غير المتزامنةAsynchronous Callbacks و تسمح ل Node.js بتنفيذ مهام مثل قراءة الملفات، والتعامل مع طلبات الشبكة
/////////////////////////////
//2
//Libuv هي مكتبة C متعددة (Cross-platform C library) تم تطويرها في الأصل لـ Node.js.
//هي المكتبة المسؤولة عن توفير طبقة تجريد (Abstraction Layer) لعمليات الإدخال/الإخراج غير المانعة عبر أنظمة تشغيل مختلفة (Windows، Linux، macOS).
// PLAY: Managing the Event Loop , Enabling Non-Blocking I/O ,Network Operations,File System Operations
//////////////////////////////////////
//3
//عندما يتم تشغل عمليه مثل القراه او setTimeout تمر بكذا مرحله Offloading the Task في كود الجافا تم استدعاء دالة بيتم استدعاء داله  وفي حاله Libuv فان V8 لا يستطيع الانتظار. بدلاً من ذلك،
//  يقوم بتمرير مهمة  (I/O) هذه إلى مكتبة Libuv.
//Non-Blocking ProcessingLibuv في تحديد كيفية معالجة الPROCESS
//Signaling Completion
//Queuing the Callback
/////////////////////////////////////////
//4
//Call Stack قائمه علي الانتظار لل EVENTS 
///Event Loop المكونات الثلاثة الأساسية التي تعمل معًا لتمكين نموذج التنفيذ غير المتزامن (Asynchronous Execution Model) في Node.js.
//The Call Stackهي المكان الذي يتم فيه تنفيذ جميع كود JavaScript المتزامن
//هي المكان الذي تنتظر فيه دوال الاستدعاء غير المتزامنة دورها للدخول إلى حزمة الاستدعاء.The Event Queue
//////////////////////////////////////////////
//5
//5 Node.js (Node.js Thread Pool) هو مجموعة من الخيوط العاملة التي تديرها مكتبة Libuv. وظيفتها الأساسية هي معالجة العمليات التي تكون مانعة بطبيعتها (Blocking) ولا يمكن لنظام التشغيل توفير واجهة غير مانعة لها.
//جميع وظائف fs غير المتزامنة (مثل fs.readFile و fs.writeFile).File System I/O)
//eavy Cryptography
//////////////////////////////////
//6
//هو كود يتم تنفيذه بشكل متزامن (Synchronously). عندما يتم تشغيل هذا الكود، فإنه يتوقف وينتظر حتى يتم الانتهاء من العملية قبل السماح للتعليمات التالية بالاستمرار.Blocking Code
//Non-Blocking Codeالكود الذي يتم تنفيذه بشكل غير متزامن (Asynchronously). عندما يتم تشغيل هذا الكود، فإنه يمنع العملية إلى نظام التشغيل أو إلى خيط عامل (Worker Thread) ويسمح للخيط الرئيسي بالاستمرار فورًا.

