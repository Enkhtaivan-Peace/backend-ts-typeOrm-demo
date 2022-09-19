"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Database = void 0;
var data_source_1 = require("../config/data-source");
// AppDataSource.initialize().then(async () => {
//     console.log("Inserting a new user into the database...")
//     // const user = new User()
//     // user.firstName = "Timber"
//     // user.lastName = "Saw"
//     // user.age = 25
//     // await AppDataSource.manager.save(user)
//     // console.log("Saved a new user with id: " + user.id)
//     // console.log("Loading users from the database...")
//     // const users = await AppDataSource.manager.find(User)
//     // console.log("Loaded users: ", users)
//     // console.log("Here you can setup and run express / fastify / any other framework.")
// }).catch(error => console.log(error))
var Database = /** @class */ (function () {
    function Database() {
        data_source_1.AppDataSource.initialize().then(function () {
            console.log('Database - тай холбогдлоо.');
        }).catch(function (error) { return console.log(error); });
    }
    return Database;
}());
exports.Database = Database;
//# sourceMappingURL=db.js.map