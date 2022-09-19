"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
var express_1 = __importDefault(require("express"));
var dotenv_1 = __importDefault(require("dotenv"));
var http_errors_1 = __importDefault(require("http-errors"));
dotenv_1.default.config();
var app = (0, express_1.default)();
var port = process.env.PORT;
app.get('/', function (req, res) {
    res.send('express + Typescript server');
});
app.use(function () {
    throw (0, http_errors_1.default)(404, "Route not found");
});
app.listen(port, function () {
    console.log("".concat(port, ": \u043F\u043E\u0440\u0442 \u0434\u044D\u044D\u0440 \u0441\u0435\u0440\u0432\u044D\u0440 \u0430\u0441\u043B\u0430\u0430 ..."));
});
//# sourceMappingURL=app.js.map