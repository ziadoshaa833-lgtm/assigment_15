"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.authtype = void 0;
const graphql_1 = require("graphql");
const graphql_2 = require("graphql");
exports.authtype = new graphql_1.GraphQLObjectType({
    name: "sayhi",
    fields: {
        name: {
            type: new graphql_2.GraphQLNonNull((graphql_1.GraphQLString))
        }
    }
});
