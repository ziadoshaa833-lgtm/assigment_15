"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.gqlschema = void 0;
const graphql_1 = require("graphql");
const graphql_2 = require("graphql");
exports.gqlschema = new graphql_1.GraphQLSchema({
    query: new graphql_1.GraphQLObjectType({
        name: "root_post",
        fields: {
            sayhi: {
                type: new graphql_1.GraphQLObjectType({
                    name: "sayhi",
                    fields: {
                        name: {
                            type: new graphql_2.GraphQLNonNull((graphql_1.GraphQLString))
                        }
                    }
                }),
                args: {
                    name: { type: graphql_1.GraphQLString }
                },
                resolve: (parent, args) => {
                    let { name } = args;
                    return { name };
                }
            }
        }
    })
});
