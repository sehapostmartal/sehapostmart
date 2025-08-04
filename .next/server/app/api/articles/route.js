"use strict";
/*
 * ATTENTION: An "eval-source-map" devtool has been used.
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file with attached SourceMaps in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
(() => {
var exports = {};
exports.id = "app/api/articles/route";
exports.ids = ["app/api/articles/route"];
exports.modules = {

/***/ "next/dist/compiled/next-server/app-page.runtime.dev.js":
/*!*************************************************************************!*\
  !*** external "next/dist/compiled/next-server/app-page.runtime.dev.js" ***!
  \*************************************************************************/
/***/ ((module) => {

module.exports = require("next/dist/compiled/next-server/app-page.runtime.dev.js");

/***/ }),

/***/ "next/dist/compiled/next-server/app-route.runtime.dev.js":
/*!**************************************************************************!*\
  !*** external "next/dist/compiled/next-server/app-route.runtime.dev.js" ***!
  \**************************************************************************/
/***/ ((module) => {

module.exports = require("next/dist/compiled/next-server/app-route.runtime.dev.js");

/***/ }),

/***/ "crypto":
/*!*************************!*\
  !*** external "crypto" ***!
  \*************************/
/***/ ((module) => {

module.exports = require("crypto");

/***/ }),

/***/ "fs":
/*!*********************!*\
  !*** external "fs" ***!
  \*********************/
/***/ ((module) => {

module.exports = require("fs");

/***/ }),

/***/ "net":
/*!**********************!*\
  !*** external "net" ***!
  \**********************/
/***/ ((module) => {

module.exports = require("net");

/***/ }),

/***/ "os":
/*!*********************!*\
  !*** external "os" ***!
  \*********************/
/***/ ((module) => {

module.exports = require("os");

/***/ }),

/***/ "perf_hooks":
/*!*****************************!*\
  !*** external "perf_hooks" ***!
  \*****************************/
/***/ ((module) => {

module.exports = require("perf_hooks");

/***/ }),

/***/ "stream":
/*!*************************!*\
  !*** external "stream" ***!
  \*************************/
/***/ ((module) => {

module.exports = require("stream");

/***/ }),

/***/ "tls":
/*!**********************!*\
  !*** external "tls" ***!
  \**********************/
/***/ ((module) => {

module.exports = require("tls");

/***/ }),

/***/ "(rsc)/./node_modules/next/dist/build/webpack/loaders/next-app-loader.js?name=app%2Fapi%2Farticles%2Froute&page=%2Fapi%2Farticles%2Froute&appPaths=&pagePath=private-next-app-dir%2Fapi%2Farticles%2Froute.ts&appDir=C%3A%5CUsers%5Cprofi%5CCascadeProjects%5Csehapostmart%5Csrc%5Capp&pageExtensions=tsx&pageExtensions=ts&pageExtensions=jsx&pageExtensions=js&rootDir=C%3A%5CUsers%5Cprofi%5CCascadeProjects%5Csehapostmart&isDev=true&tsconfigPath=tsconfig.json&basePath=&assetPrefix=&nextConfigOutput=&preferredRegion=&middlewareConfig=e30%3D!":
/*!********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/next/dist/build/webpack/loaders/next-app-loader.js?name=app%2Fapi%2Farticles%2Froute&page=%2Fapi%2Farticles%2Froute&appPaths=&pagePath=private-next-app-dir%2Fapi%2Farticles%2Froute.ts&appDir=C%3A%5CUsers%5Cprofi%5CCascadeProjects%5Csehapostmart%5Csrc%5Capp&pageExtensions=tsx&pageExtensions=ts&pageExtensions=jsx&pageExtensions=js&rootDir=C%3A%5CUsers%5Cprofi%5CCascadeProjects%5Csehapostmart&isDev=true&tsconfigPath=tsconfig.json&basePath=&assetPrefix=&nextConfigOutput=&preferredRegion=&middlewareConfig=e30%3D! ***!
  \********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   originalPathname: () => (/* binding */ originalPathname),\n/* harmony export */   patchFetch: () => (/* binding */ patchFetch),\n/* harmony export */   requestAsyncStorage: () => (/* binding */ requestAsyncStorage),\n/* harmony export */   routeModule: () => (/* binding */ routeModule),\n/* harmony export */   serverHooks: () => (/* binding */ serverHooks),\n/* harmony export */   staticGenerationAsyncStorage: () => (/* binding */ staticGenerationAsyncStorage)\n/* harmony export */ });\n/* harmony import */ var next_dist_server_future_route_modules_app_route_module_compiled__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! next/dist/server/future/route-modules/app-route/module.compiled */ \"(rsc)/./node_modules/next/dist/server/future/route-modules/app-route/module.compiled.js\");\n/* harmony import */ var next_dist_server_future_route_modules_app_route_module_compiled__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(next_dist_server_future_route_modules_app_route_module_compiled__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var next_dist_server_future_route_kind__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! next/dist/server/future/route-kind */ \"(rsc)/./node_modules/next/dist/server/future/route-kind.js\");\n/* harmony import */ var next_dist_server_lib_patch_fetch__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! next/dist/server/lib/patch-fetch */ \"(rsc)/./node_modules/next/dist/server/lib/patch-fetch.js\");\n/* harmony import */ var next_dist_server_lib_patch_fetch__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(next_dist_server_lib_patch_fetch__WEBPACK_IMPORTED_MODULE_2__);\n/* harmony import */ var C_Users_profi_CascadeProjects_sehapostmart_src_app_api_articles_route_ts__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./src/app/api/articles/route.ts */ \"(rsc)/./src/app/api/articles/route.ts\");\n\n\n\n\n// We inject the nextConfigOutput here so that we can use them in the route\n// module.\nconst nextConfigOutput = \"\"\nconst routeModule = new next_dist_server_future_route_modules_app_route_module_compiled__WEBPACK_IMPORTED_MODULE_0__.AppRouteRouteModule({\n    definition: {\n        kind: next_dist_server_future_route_kind__WEBPACK_IMPORTED_MODULE_1__.RouteKind.APP_ROUTE,\n        page: \"/api/articles/route\",\n        pathname: \"/api/articles\",\n        filename: \"route\",\n        bundlePath: \"app/api/articles/route\"\n    },\n    resolvedPagePath: \"C:\\\\Users\\\\profi\\\\CascadeProjects\\\\sehapostmart\\\\src\\\\app\\\\api\\\\articles\\\\route.ts\",\n    nextConfigOutput,\n    userland: C_Users_profi_CascadeProjects_sehapostmart_src_app_api_articles_route_ts__WEBPACK_IMPORTED_MODULE_3__\n});\n// Pull out the exports that we need to expose from the module. This should\n// be eliminated when we've moved the other routes to the new format. These\n// are used to hook into the route.\nconst { requestAsyncStorage, staticGenerationAsyncStorage, serverHooks } = routeModule;\nconst originalPathname = \"/api/articles/route\";\nfunction patchFetch() {\n    return (0,next_dist_server_lib_patch_fetch__WEBPACK_IMPORTED_MODULE_2__.patchFetch)({\n        serverHooks,\n        staticGenerationAsyncStorage\n    });\n}\n\n\n//# sourceMappingURL=app-route.js.map//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiKHJzYykvLi9ub2RlX21vZHVsZXMvbmV4dC9kaXN0L2J1aWxkL3dlYnBhY2svbG9hZGVycy9uZXh0LWFwcC1sb2FkZXIuanM/bmFtZT1hcHAlMkZhcGklMkZhcnRpY2xlcyUyRnJvdXRlJnBhZ2U9JTJGYXBpJTJGYXJ0aWNsZXMlMkZyb3V0ZSZhcHBQYXRocz0mcGFnZVBhdGg9cHJpdmF0ZS1uZXh0LWFwcC1kaXIlMkZhcGklMkZhcnRpY2xlcyUyRnJvdXRlLnRzJmFwcERpcj1DJTNBJTVDVXNlcnMlNUNwcm9maSU1Q0Nhc2NhZGVQcm9qZWN0cyU1Q3NlaGFwb3N0bWFydCU1Q3NyYyU1Q2FwcCZwYWdlRXh0ZW5zaW9ucz10c3gmcGFnZUV4dGVuc2lvbnM9dHMmcGFnZUV4dGVuc2lvbnM9anN4JnBhZ2VFeHRlbnNpb25zPWpzJnJvb3REaXI9QyUzQSU1Q1VzZXJzJTVDcHJvZmklNUNDYXNjYWRlUHJvamVjdHMlNUNzZWhhcG9zdG1hcnQmaXNEZXY9dHJ1ZSZ0c2NvbmZpZ1BhdGg9dHNjb25maWcuanNvbiZiYXNlUGF0aD0mYXNzZXRQcmVmaXg9Jm5leHRDb25maWdPdXRwdXQ9JnByZWZlcnJlZFJlZ2lvbj0mbWlkZGxld2FyZUNvbmZpZz1lMzAlM0QhIiwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7OztBQUFzRztBQUN2QztBQUNjO0FBQ2tDO0FBQy9HO0FBQ0E7QUFDQTtBQUNBLHdCQUF3QixnSEFBbUI7QUFDM0M7QUFDQSxjQUFjLHlFQUFTO0FBQ3ZCO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsS0FBSztBQUNMO0FBQ0E7QUFDQSxZQUFZO0FBQ1osQ0FBQztBQUNEO0FBQ0E7QUFDQTtBQUNBLFFBQVEsaUVBQWlFO0FBQ3pFO0FBQ0E7QUFDQSxXQUFXLDRFQUFXO0FBQ3RCO0FBQ0E7QUFDQSxLQUFLO0FBQ0w7QUFDdUg7O0FBRXZIIiwic291cmNlcyI6WyJ3ZWJwYWNrOi8vc2VoYXBvc3RtYXJ0Lz84YWM2Il0sInNvdXJjZXNDb250ZW50IjpbImltcG9ydCB7IEFwcFJvdXRlUm91dGVNb2R1bGUgfSBmcm9tIFwibmV4dC9kaXN0L3NlcnZlci9mdXR1cmUvcm91dGUtbW9kdWxlcy9hcHAtcm91dGUvbW9kdWxlLmNvbXBpbGVkXCI7XG5pbXBvcnQgeyBSb3V0ZUtpbmQgfSBmcm9tIFwibmV4dC9kaXN0L3NlcnZlci9mdXR1cmUvcm91dGUta2luZFwiO1xuaW1wb3J0IHsgcGF0Y2hGZXRjaCBhcyBfcGF0Y2hGZXRjaCB9IGZyb20gXCJuZXh0L2Rpc3Qvc2VydmVyL2xpYi9wYXRjaC1mZXRjaFwiO1xuaW1wb3J0ICogYXMgdXNlcmxhbmQgZnJvbSBcIkM6XFxcXFVzZXJzXFxcXHByb2ZpXFxcXENhc2NhZGVQcm9qZWN0c1xcXFxzZWhhcG9zdG1hcnRcXFxcc3JjXFxcXGFwcFxcXFxhcGlcXFxcYXJ0aWNsZXNcXFxccm91dGUudHNcIjtcbi8vIFdlIGluamVjdCB0aGUgbmV4dENvbmZpZ091dHB1dCBoZXJlIHNvIHRoYXQgd2UgY2FuIHVzZSB0aGVtIGluIHRoZSByb3V0ZVxuLy8gbW9kdWxlLlxuY29uc3QgbmV4dENvbmZpZ091dHB1dCA9IFwiXCJcbmNvbnN0IHJvdXRlTW9kdWxlID0gbmV3IEFwcFJvdXRlUm91dGVNb2R1bGUoe1xuICAgIGRlZmluaXRpb246IHtcbiAgICAgICAga2luZDogUm91dGVLaW5kLkFQUF9ST1VURSxcbiAgICAgICAgcGFnZTogXCIvYXBpL2FydGljbGVzL3JvdXRlXCIsXG4gICAgICAgIHBhdGhuYW1lOiBcIi9hcGkvYXJ0aWNsZXNcIixcbiAgICAgICAgZmlsZW5hbWU6IFwicm91dGVcIixcbiAgICAgICAgYnVuZGxlUGF0aDogXCJhcHAvYXBpL2FydGljbGVzL3JvdXRlXCJcbiAgICB9LFxuICAgIHJlc29sdmVkUGFnZVBhdGg6IFwiQzpcXFxcVXNlcnNcXFxccHJvZmlcXFxcQ2FzY2FkZVByb2plY3RzXFxcXHNlaGFwb3N0bWFydFxcXFxzcmNcXFxcYXBwXFxcXGFwaVxcXFxhcnRpY2xlc1xcXFxyb3V0ZS50c1wiLFxuICAgIG5leHRDb25maWdPdXRwdXQsXG4gICAgdXNlcmxhbmRcbn0pO1xuLy8gUHVsbCBvdXQgdGhlIGV4cG9ydHMgdGhhdCB3ZSBuZWVkIHRvIGV4cG9zZSBmcm9tIHRoZSBtb2R1bGUuIFRoaXMgc2hvdWxkXG4vLyBiZSBlbGltaW5hdGVkIHdoZW4gd2UndmUgbW92ZWQgdGhlIG90aGVyIHJvdXRlcyB0byB0aGUgbmV3IGZvcm1hdC4gVGhlc2Vcbi8vIGFyZSB1c2VkIHRvIGhvb2sgaW50byB0aGUgcm91dGUuXG5jb25zdCB7IHJlcXVlc3RBc3luY1N0b3JhZ2UsIHN0YXRpY0dlbmVyYXRpb25Bc3luY1N0b3JhZ2UsIHNlcnZlckhvb2tzIH0gPSByb3V0ZU1vZHVsZTtcbmNvbnN0IG9yaWdpbmFsUGF0aG5hbWUgPSBcIi9hcGkvYXJ0aWNsZXMvcm91dGVcIjtcbmZ1bmN0aW9uIHBhdGNoRmV0Y2goKSB7XG4gICAgcmV0dXJuIF9wYXRjaEZldGNoKHtcbiAgICAgICAgc2VydmVySG9va3MsXG4gICAgICAgIHN0YXRpY0dlbmVyYXRpb25Bc3luY1N0b3JhZ2VcbiAgICB9KTtcbn1cbmV4cG9ydCB7IHJvdXRlTW9kdWxlLCByZXF1ZXN0QXN5bmNTdG9yYWdlLCBzdGF0aWNHZW5lcmF0aW9uQXN5bmNTdG9yYWdlLCBzZXJ2ZXJIb29rcywgb3JpZ2luYWxQYXRobmFtZSwgcGF0Y2hGZXRjaCwgIH07XG5cbi8vIyBzb3VyY2VNYXBwaW5nVVJMPWFwcC1yb3V0ZS5qcy5tYXAiXSwibmFtZXMiOltdLCJzb3VyY2VSb290IjoiIn0=\n//# sourceURL=webpack-internal:///(rsc)/./node_modules/next/dist/build/webpack/loaders/next-app-loader.js?name=app%2Fapi%2Farticles%2Froute&page=%2Fapi%2Farticles%2Froute&appPaths=&pagePath=private-next-app-dir%2Fapi%2Farticles%2Froute.ts&appDir=C%3A%5CUsers%5Cprofi%5CCascadeProjects%5Csehapostmart%5Csrc%5Capp&pageExtensions=tsx&pageExtensions=ts&pageExtensions=jsx&pageExtensions=js&rootDir=C%3A%5CUsers%5Cprofi%5CCascadeProjects%5Csehapostmart&isDev=true&tsconfigPath=tsconfig.json&basePath=&assetPrefix=&nextConfigOutput=&preferredRegion=&middlewareConfig=e30%3D!\n");

/***/ }),

/***/ "(rsc)/./src/app/api/articles/route.ts":
/*!***************************************!*\
  !*** ./src/app/api/articles/route.ts ***!
  \***************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   GET: () => (/* binding */ GET),\n/* harmony export */   POST: () => (/* binding */ POST)\n/* harmony export */ });\n/* harmony import */ var _lib_db__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @/lib/db */ \"(rsc)/./src/lib/db/index.ts\");\n/* harmony import */ var _lib_db_schema__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @/lib/db/schema */ \"(rsc)/./src/lib/db/schema.ts\");\n/* harmony import */ var next_server__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! next/server */ \"(rsc)/./node_modules/next/dist/api/server.js\");\n/* harmony import */ var drizzle_orm__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! drizzle-orm */ \"(rsc)/./node_modules/drizzle-orm/sql/expressions/conditions.js\");\n\n\n\n\n// GET all articles\nasync function GET() {\n    try {\n        const allArticles = await _lib_db__WEBPACK_IMPORTED_MODULE_0__.db.select().from(_lib_db_schema__WEBPACK_IMPORTED_MODULE_1__.articles).where((0,drizzle_orm__WEBPACK_IMPORTED_MODULE_3__.eq)(_lib_db_schema__WEBPACK_IMPORTED_MODULE_1__.articles.status, \"active\"));\n        return next_server__WEBPACK_IMPORTED_MODULE_2__.NextResponse.json(allArticles, {\n            status: 200\n        });\n    } catch (error) {\n        console.error(\"Failed to fetch articles:\", error);\n        return next_server__WEBPACK_IMPORTED_MODULE_2__.NextResponse.json({\n            message: \"Failed to fetch articles\"\n        }, {\n            status: 500\n        });\n    }\n}\n// POST a new article\nasync function POST(request) {\n    try {\n        const body = await request.json();\n        const { title, category, content, imageUrl } = body;\n        if (!title || !category) {\n            return next_server__WEBPACK_IMPORTED_MODULE_2__.NextResponse.json({\n                message: \"Title and category are required\"\n            }, {\n                status: 400\n            });\n        }\n        const newArticle = await _lib_db__WEBPACK_IMPORTED_MODULE_0__.db.insert(_lib_db_schema__WEBPACK_IMPORTED_MODULE_1__.articles).values({\n            title,\n            category,\n            content,\n            imageUrl\n        }).returning();\n        return next_server__WEBPACK_IMPORTED_MODULE_2__.NextResponse.json(newArticle[0], {\n            status: 201\n        });\n    } catch (error) {\n        console.error(\"Failed to create article:\", error);\n        return next_server__WEBPACK_IMPORTED_MODULE_2__.NextResponse.json({\n            message: \"Failed to create article\"\n        }, {\n            status: 500\n        });\n    }\n}\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiKHJzYykvLi9zcmMvYXBwL2FwaS9hcnRpY2xlcy9yb3V0ZS50cyIsIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7QUFBOEI7QUFDYTtBQUNBO0FBQ1Y7QUFFakMsbUJBQW1CO0FBQ1osZUFBZUk7SUFDcEIsSUFBSTtRQUNGLE1BQU1DLGNBQWMsTUFBTUwsdUNBQUVBLENBQUNNLE1BQU0sR0FBR0MsSUFBSSxDQUFDTixvREFBUUEsRUFBRU8sS0FBSyxDQUFDTCwrQ0FBRUEsQ0FBQ0Ysb0RBQVFBLENBQUNRLE1BQU0sRUFBRTtRQUMvRSxPQUFPUCxxREFBWUEsQ0FBQ1EsSUFBSSxDQUFDTCxhQUFhO1lBQUVJLFFBQVE7UUFBSTtJQUN0RCxFQUFFLE9BQU9FLE9BQU87UUFDZEMsUUFBUUQsS0FBSyxDQUFDLDZCQUE2QkE7UUFDM0MsT0FBT1QscURBQVlBLENBQUNRLElBQUksQ0FBQztZQUFFRyxTQUFTO1FBQTJCLEdBQUc7WUFBRUosUUFBUTtRQUFJO0lBQ2xGO0FBQ0Y7QUFFQSxxQkFBcUI7QUFDZCxlQUFlSyxLQUFLQyxPQUFnQjtJQUN6QyxJQUFJO1FBQ0YsTUFBTUMsT0FBTyxNQUFNRCxRQUFRTCxJQUFJO1FBQy9CLE1BQU0sRUFBRU8sS0FBSyxFQUFFQyxRQUFRLEVBQUVDLE9BQU8sRUFBRUMsUUFBUSxFQUFFLEdBQUdKO1FBRS9DLElBQUksQ0FBQ0MsU0FBUyxDQUFDQyxVQUFVO1lBQ3ZCLE9BQU9oQixxREFBWUEsQ0FBQ1EsSUFBSSxDQUFDO2dCQUFFRyxTQUFTO1lBQWtDLEdBQUc7Z0JBQUVKLFFBQVE7WUFBSTtRQUN6RjtRQUVBLE1BQU1ZLGFBQWEsTUFBTXJCLHVDQUFFQSxDQUN4QnNCLE1BQU0sQ0FBQ3JCLG9EQUFRQSxFQUNmc0IsTUFBTSxDQUFDO1lBQ05OO1lBQ0FDO1lBQ0FDO1lBQ0FDO1FBQ0YsR0FDQ0ksU0FBUztRQUVaLE9BQU90QixxREFBWUEsQ0FBQ1EsSUFBSSxDQUFDVyxVQUFVLENBQUMsRUFBRSxFQUFFO1lBQUVaLFFBQVE7UUFBSTtJQUN4RCxFQUFFLE9BQU9FLE9BQU87UUFDZEMsUUFBUUQsS0FBSyxDQUFDLDZCQUE2QkE7UUFDM0MsT0FBT1QscURBQVlBLENBQUNRLElBQUksQ0FBQztZQUFFRyxTQUFTO1FBQTJCLEdBQUc7WUFBRUosUUFBUTtRQUFJO0lBQ2xGO0FBQ0YiLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly9zZWhhcG9zdG1hcnQvLi9zcmMvYXBwL2FwaS9hcnRpY2xlcy9yb3V0ZS50cz83YTRmIl0sInNvdXJjZXNDb250ZW50IjpbImltcG9ydCB7IGRiIH0gZnJvbSAnQC9saWIvZGInO1xuaW1wb3J0IHsgYXJ0aWNsZXMgfSBmcm9tICdAL2xpYi9kYi9zY2hlbWEnO1xuaW1wb3J0IHsgTmV4dFJlc3BvbnNlIH0gZnJvbSAnbmV4dC9zZXJ2ZXInO1xuaW1wb3J0IHsgZXEgfSBmcm9tICdkcml6emxlLW9ybSc7XG5cbi8vIEdFVCBhbGwgYXJ0aWNsZXNcbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBHRVQoKSB7XG4gIHRyeSB7XG4gICAgY29uc3QgYWxsQXJ0aWNsZXMgPSBhd2FpdCBkYi5zZWxlY3QoKS5mcm9tKGFydGljbGVzKS53aGVyZShlcShhcnRpY2xlcy5zdGF0dXMsICdhY3RpdmUnKSk7XG4gICAgcmV0dXJuIE5leHRSZXNwb25zZS5qc29uKGFsbEFydGljbGVzLCB7IHN0YXR1czogMjAwIH0pO1xuICB9IGNhdGNoIChlcnJvcikge1xuICAgIGNvbnNvbGUuZXJyb3IoJ0ZhaWxlZCB0byBmZXRjaCBhcnRpY2xlczonLCBlcnJvcik7XG4gICAgcmV0dXJuIE5leHRSZXNwb25zZS5qc29uKHsgbWVzc2FnZTogJ0ZhaWxlZCB0byBmZXRjaCBhcnRpY2xlcycgfSwgeyBzdGF0dXM6IDUwMCB9KTtcbiAgfVxufVxuXG4vLyBQT1NUIGEgbmV3IGFydGljbGVcbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBQT1NUKHJlcXVlc3Q6IFJlcXVlc3QpIHtcbiAgdHJ5IHtcbiAgICBjb25zdCBib2R5ID0gYXdhaXQgcmVxdWVzdC5qc29uKCk7XG4gICAgY29uc3QgeyB0aXRsZSwgY2F0ZWdvcnksIGNvbnRlbnQsIGltYWdlVXJsIH0gPSBib2R5O1xuXG4gICAgaWYgKCF0aXRsZSB8fCAhY2F0ZWdvcnkpIHtcbiAgICAgIHJldHVybiBOZXh0UmVzcG9uc2UuanNvbih7IG1lc3NhZ2U6ICdUaXRsZSBhbmQgY2F0ZWdvcnkgYXJlIHJlcXVpcmVkJyB9LCB7IHN0YXR1czogNDAwIH0pO1xuICAgIH1cblxuICAgIGNvbnN0IG5ld0FydGljbGUgPSBhd2FpdCBkYlxuICAgICAgLmluc2VydChhcnRpY2xlcylcbiAgICAgIC52YWx1ZXMoe1xuICAgICAgICB0aXRsZSxcbiAgICAgICAgY2F0ZWdvcnksXG4gICAgICAgIGNvbnRlbnQsXG4gICAgICAgIGltYWdlVXJsLFxuICAgICAgfSlcbiAgICAgIC5yZXR1cm5pbmcoKTtcblxuICAgIHJldHVybiBOZXh0UmVzcG9uc2UuanNvbihuZXdBcnRpY2xlWzBdLCB7IHN0YXR1czogMjAxIH0pO1xuICB9IGNhdGNoIChlcnJvcikge1xuICAgIGNvbnNvbGUuZXJyb3IoJ0ZhaWxlZCB0byBjcmVhdGUgYXJ0aWNsZTonLCBlcnJvcik7XG4gICAgcmV0dXJuIE5leHRSZXNwb25zZS5qc29uKHsgbWVzc2FnZTogJ0ZhaWxlZCB0byBjcmVhdGUgYXJ0aWNsZScgfSwgeyBzdGF0dXM6IDUwMCB9KTtcbiAgfVxufVxuIl0sIm5hbWVzIjpbImRiIiwiYXJ0aWNsZXMiLCJOZXh0UmVzcG9uc2UiLCJlcSIsIkdFVCIsImFsbEFydGljbGVzIiwic2VsZWN0IiwiZnJvbSIsIndoZXJlIiwic3RhdHVzIiwianNvbiIsImVycm9yIiwiY29uc29sZSIsIm1lc3NhZ2UiLCJQT1NUIiwicmVxdWVzdCIsImJvZHkiLCJ0aXRsZSIsImNhdGVnb3J5IiwiY29udGVudCIsImltYWdlVXJsIiwibmV3QXJ0aWNsZSIsImluc2VydCIsInZhbHVlcyIsInJldHVybmluZyJdLCJzb3VyY2VSb290IjoiIn0=\n//# sourceURL=webpack-internal:///(rsc)/./src/app/api/articles/route.ts\n");

/***/ }),

/***/ "(rsc)/./src/lib/db/index.ts":
/*!*****************************!*\
  !*** ./src/lib/db/index.ts ***!
  \*****************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   db: () => (/* binding */ db)\n/* harmony export */ });\n/* harmony import */ var drizzle_orm_postgres_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! drizzle-orm/postgres-js */ \"(rsc)/./node_modules/drizzle-orm/postgres-js/driver.js\");\n/* harmony import */ var postgres__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! postgres */ \"(rsc)/./node_modules/postgres/src/index.js\");\n/* harmony import */ var _schema__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./schema */ \"(rsc)/./src/lib/db/schema.ts\");\n\n\n\nif (!process.env.DATABASE_URL) {\n    throw new Error(\"DATABASE_URL is not set in .env.local\");\n}\nconst client = (0,postgres__WEBPACK_IMPORTED_MODULE_0__[\"default\"])(process.env.DATABASE_URL);\nconst db = (0,drizzle_orm_postgres_js__WEBPACK_IMPORTED_MODULE_2__.drizzle)(client, {\n    schema: _schema__WEBPACK_IMPORTED_MODULE_1__\n});\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiKHJzYykvLi9zcmMvbGliL2RiL2luZGV4LnRzIiwibWFwcGluZ3MiOiI7Ozs7Ozs7QUFBa0Q7QUFDbEI7QUFDRztBQUVuQyxJQUFJLENBQUNHLFFBQVFDLEdBQUcsQ0FBQ0MsWUFBWSxFQUFFO0lBQzdCLE1BQU0sSUFBSUMsTUFBTTtBQUNsQjtBQUVBLE1BQU1DLFNBQVNOLG9EQUFRQSxDQUFDRSxRQUFRQyxHQUFHLENBQUNDLFlBQVk7QUFDekMsTUFBTUcsS0FBS1IsZ0VBQU9BLENBQUNPLFFBQVE7SUFBRUwsTUFBTUEsc0NBQUFBO0FBQUMsR0FBRyIsInNvdXJjZXMiOlsid2VicGFjazovL3NlaGFwb3N0bWFydC8uL3NyYy9saWIvZGIvaW5kZXgudHM/NThkOCJdLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgeyBkcml6emxlIH0gZnJvbSAnZHJpenpsZS1vcm0vcG9zdGdyZXMtanMnO1xuaW1wb3J0IHBvc3RncmVzIGZyb20gJ3Bvc3RncmVzJztcbmltcG9ydCAqIGFzIHNjaGVtYSBmcm9tICcuL3NjaGVtYSc7XG5cbmlmICghcHJvY2Vzcy5lbnYuREFUQUJBU0VfVVJMKSB7XG4gIHRocm93IG5ldyBFcnJvcignREFUQUJBU0VfVVJMIGlzIG5vdCBzZXQgaW4gLmVudi5sb2NhbCcpO1xufVxuXG5jb25zdCBjbGllbnQgPSBwb3N0Z3Jlcyhwcm9jZXNzLmVudi5EQVRBQkFTRV9VUkwpO1xuZXhwb3J0IGNvbnN0IGRiID0gZHJpenpsZShjbGllbnQsIHsgc2NoZW1hIH0pO1xuIl0sIm5hbWVzIjpbImRyaXp6bGUiLCJwb3N0Z3JlcyIsInNjaGVtYSIsInByb2Nlc3MiLCJlbnYiLCJEQVRBQkFTRV9VUkwiLCJFcnJvciIsImNsaWVudCIsImRiIl0sInNvdXJjZVJvb3QiOiIifQ==\n//# sourceURL=webpack-internal:///(rsc)/./src/lib/db/index.ts\n");

/***/ }),

/***/ "(rsc)/./src/lib/db/schema.ts":
/*!******************************!*\
  !*** ./src/lib/db/schema.ts ***!
  \******************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   articles: () => (/* binding */ articles),\n/* harmony export */   products: () => (/* binding */ products)\n/* harmony export */ });\n/* harmony import */ var drizzle_orm_pg_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! drizzle-orm/pg-core */ \"(rsc)/./node_modules/drizzle-orm/pg-core/table.js\");\n/* harmony import */ var drizzle_orm_pg_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! drizzle-orm/pg-core */ \"(rsc)/./node_modules/drizzle-orm/pg-core/columns/uuid.js\");\n/* harmony import */ var drizzle_orm_pg_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! drizzle-orm/pg-core */ \"(rsc)/./node_modules/drizzle-orm/pg-core/columns/text.js\");\n/* harmony import */ var drizzle_orm_pg_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! drizzle-orm/pg-core */ \"(rsc)/./node_modules/drizzle-orm/pg-core/columns/numeric.js\");\n/* harmony import */ var drizzle_orm_pg_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! drizzle-orm/pg-core */ \"(rsc)/./node_modules/drizzle-orm/pg-core/columns/timestamp.js\");\n/* harmony import */ var drizzle_orm_pg_core__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! drizzle-orm/pg-core */ \"(rsc)/./node_modules/drizzle-orm/pg-core/columns/boolean.js\");\n/* harmony import */ var drizzle_orm_pg_core__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! drizzle-orm/pg-core */ \"(rsc)/./node_modules/drizzle-orm/pg-core/columns/integer.js\");\n\nconst products = (0,drizzle_orm_pg_core__WEBPACK_IMPORTED_MODULE_0__.pgTable)(\"products\", {\n    id: (0,drizzle_orm_pg_core__WEBPACK_IMPORTED_MODULE_1__.uuid)(\"id\").primaryKey().defaultRandom(),\n    name: (0,drizzle_orm_pg_core__WEBPACK_IMPORTED_MODULE_2__.text)(\"name\").notNull(),\n    category: (0,drizzle_orm_pg_core__WEBPACK_IMPORTED_MODULE_2__.text)(\"category\").notNull(),\n    price: (0,drizzle_orm_pg_core__WEBPACK_IMPORTED_MODULE_3__.numeric)(\"price\").notNull(),\n    description: (0,drizzle_orm_pg_core__WEBPACK_IMPORTED_MODULE_2__.text)(\"description\"),\n    benefits: (0,drizzle_orm_pg_core__WEBPACK_IMPORTED_MODULE_2__.text)(\"benefits\"),\n    usage: (0,drizzle_orm_pg_core__WEBPACK_IMPORTED_MODULE_2__.text)(\"usage\"),\n    ingredients: (0,drizzle_orm_pg_core__WEBPACK_IMPORTED_MODULE_2__.text)(\"ingredients\"),\n    imageUrl: (0,drizzle_orm_pg_core__WEBPACK_IMPORTED_MODULE_2__.text)(\"imageurl\"),\n    status: (0,drizzle_orm_pg_core__WEBPACK_IMPORTED_MODULE_2__.text)(\"status\").notNull().default(\"active\"),\n    createdAt: (0,drizzle_orm_pg_core__WEBPACK_IMPORTED_MODULE_4__.timestamp)(\"created_at\").defaultNow()\n});\nconst articles = (0,drizzle_orm_pg_core__WEBPACK_IMPORTED_MODULE_0__.pgTable)(\"articles\", {\n    id: (0,drizzle_orm_pg_core__WEBPACK_IMPORTED_MODULE_1__.uuid)(\"id\").primaryKey().defaultRandom(),\n    title: (0,drizzle_orm_pg_core__WEBPACK_IMPORTED_MODULE_2__.text)(\"title\").notNull(),\n    category: (0,drizzle_orm_pg_core__WEBPACK_IMPORTED_MODULE_2__.text)(\"category\").notNull(),\n    content: (0,drizzle_orm_pg_core__WEBPACK_IMPORTED_MODULE_2__.text)(\"content\"),\n    imageUrl: (0,drizzle_orm_pg_core__WEBPACK_IMPORTED_MODULE_2__.text)(\"imageurl\"),\n    createdAt: (0,drizzle_orm_pg_core__WEBPACK_IMPORTED_MODULE_4__.timestamp)(\"created_at\").defaultNow(),\n    status: (0,drizzle_orm_pg_core__WEBPACK_IMPORTED_MODULE_2__.text)(\"status\").notNull().default(\"active\"),\n    isFeatured: (0,drizzle_orm_pg_core__WEBPACK_IMPORTED_MODULE_5__.boolean)(\"is_featured\").default(false).notNull(),\n    viewCount: (0,drizzle_orm_pg_core__WEBPACK_IMPORTED_MODULE_6__.integer)(\"view_count\").default(0).notNull()\n});\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiKHJzYykvLi9zcmMvbGliL2RiL3NjaGVtYS50cyIsIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7QUFBZ0c7QUFFekYsTUFBTU8sV0FBV1AsNERBQU9BLENBQUMsWUFBWTtJQUMxQ1EsSUFBSU4seURBQUlBLENBQUMsTUFBTU8sVUFBVSxHQUFHQyxhQUFhO0lBQ3pDQyxNQUFNVix5REFBSUEsQ0FBQyxRQUFRVyxPQUFPO0lBQzFCQyxVQUFVWix5REFBSUEsQ0FBQyxZQUFZVyxPQUFPO0lBQ2xDRSxPQUFPWCw0REFBT0EsQ0FBQyxTQUFTUyxPQUFPO0lBQy9CRyxhQUFhZCx5REFBSUEsQ0FBQztJQUNsQmUsVUFBVWYseURBQUlBLENBQUM7SUFDZmdCLE9BQU9oQix5REFBSUEsQ0FBQztJQUNaaUIsYUFBYWpCLHlEQUFJQSxDQUFDO0lBQ2xCa0IsVUFBVWxCLHlEQUFJQSxDQUFDO0lBQ2ZtQixRQUFRbkIseURBQUlBLENBQUMsVUFBVVcsT0FBTyxHQUFHUyxPQUFPLENBQUM7SUFDekNDLFdBQVdsQiw4REFBU0EsQ0FBQyxjQUFjbUIsVUFBVTtBQUMvQyxHQUFHO0FBRUksTUFBTUMsV0FBV3hCLDREQUFPQSxDQUFDLFlBQVk7SUFDMUNRLElBQUlOLHlEQUFJQSxDQUFDLE1BQU1PLFVBQVUsR0FBR0MsYUFBYTtJQUN6Q2UsT0FBT3hCLHlEQUFJQSxDQUFDLFNBQVNXLE9BQU87SUFDNUJDLFVBQVVaLHlEQUFJQSxDQUFDLFlBQVlXLE9BQU87SUFDbENjLFNBQVN6Qix5REFBSUEsQ0FBQztJQUNka0IsVUFBVWxCLHlEQUFJQSxDQUFDO0lBQ2ZxQixXQUFXbEIsOERBQVNBLENBQUMsY0FBY21CLFVBQVU7SUFDN0NILFFBQVFuQix5REFBSUEsQ0FBQyxVQUFVVyxPQUFPLEdBQUdTLE9BQU8sQ0FBQztJQUN6Q00sWUFBWXRCLDREQUFPQSxDQUFDLGVBQWVnQixPQUFPLENBQUMsT0FBT1QsT0FBTztJQUN6RGdCLFdBQVd0Qiw0REFBT0EsQ0FBQyxjQUFjZSxPQUFPLENBQUMsR0FBR1QsT0FBTztBQUNyRCxHQUFHIiwic291cmNlcyI6WyJ3ZWJwYWNrOi8vc2VoYXBvc3RtYXJ0Ly4vc3JjL2xpYi9kYi9zY2hlbWEudHM/NjJiNiJdLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgeyBwZ1RhYmxlLCB0ZXh0LCB1dWlkLCBudW1lcmljLCB0aW1lc3RhbXAsIGJvb2xlYW4sIGludGVnZXIgfSBmcm9tICdkcml6emxlLW9ybS9wZy1jb3JlJztcclxuXHJcbmV4cG9ydCBjb25zdCBwcm9kdWN0cyA9IHBnVGFibGUoJ3Byb2R1Y3RzJywge1xyXG4gIGlkOiB1dWlkKCdpZCcpLnByaW1hcnlLZXkoKS5kZWZhdWx0UmFuZG9tKCksXHJcbiAgbmFtZTogdGV4dCgnbmFtZScpLm5vdE51bGwoKSxcclxuICBjYXRlZ29yeTogdGV4dCgnY2F0ZWdvcnknKS5ub3ROdWxsKCksXHJcbiAgcHJpY2U6IG51bWVyaWMoJ3ByaWNlJykubm90TnVsbCgpLFxyXG4gIGRlc2NyaXB0aW9uOiB0ZXh0KCdkZXNjcmlwdGlvbicpLFxyXG4gIGJlbmVmaXRzOiB0ZXh0KCdiZW5lZml0cycpLFxyXG4gIHVzYWdlOiB0ZXh0KCd1c2FnZScpLFxyXG4gIGluZ3JlZGllbnRzOiB0ZXh0KCdpbmdyZWRpZW50cycpLFxyXG4gIGltYWdlVXJsOiB0ZXh0KCdpbWFnZXVybCcpLFxyXG4gIHN0YXR1czogdGV4dCgnc3RhdHVzJykubm90TnVsbCgpLmRlZmF1bHQoJ2FjdGl2ZScpLFxyXG4gIGNyZWF0ZWRBdDogdGltZXN0YW1wKCdjcmVhdGVkX2F0JykuZGVmYXVsdE5vdygpXHJcbn0pO1xyXG5cclxuZXhwb3J0IGNvbnN0IGFydGljbGVzID0gcGdUYWJsZSgnYXJ0aWNsZXMnLCB7XHJcbiAgaWQ6IHV1aWQoJ2lkJykucHJpbWFyeUtleSgpLmRlZmF1bHRSYW5kb20oKSxcclxuICB0aXRsZTogdGV4dCgndGl0bGUnKS5ub3ROdWxsKCksXHJcbiAgY2F0ZWdvcnk6IHRleHQoJ2NhdGVnb3J5Jykubm90TnVsbCgpLFxyXG4gIGNvbnRlbnQ6IHRleHQoJ2NvbnRlbnQnKSxcclxuICBpbWFnZVVybDogdGV4dCgnaW1hZ2V1cmwnKSxcclxuICBjcmVhdGVkQXQ6IHRpbWVzdGFtcCgnY3JlYXRlZF9hdCcpLmRlZmF1bHROb3coKSxcclxuICBzdGF0dXM6IHRleHQoJ3N0YXR1cycpLm5vdE51bGwoKS5kZWZhdWx0KCdhY3RpdmUnKSxcclxuICBpc0ZlYXR1cmVkOiBib29sZWFuKCdpc19mZWF0dXJlZCcpLmRlZmF1bHQoZmFsc2UpLm5vdE51bGwoKSxcclxuICB2aWV3Q291bnQ6IGludGVnZXIoJ3ZpZXdfY291bnQnKS5kZWZhdWx0KDApLm5vdE51bGwoKVxyXG59KTtcclxuIl0sIm5hbWVzIjpbInBnVGFibGUiLCJ0ZXh0IiwidXVpZCIsIm51bWVyaWMiLCJ0aW1lc3RhbXAiLCJib29sZWFuIiwiaW50ZWdlciIsInByb2R1Y3RzIiwiaWQiLCJwcmltYXJ5S2V5IiwiZGVmYXVsdFJhbmRvbSIsIm5hbWUiLCJub3ROdWxsIiwiY2F0ZWdvcnkiLCJwcmljZSIsImRlc2NyaXB0aW9uIiwiYmVuZWZpdHMiLCJ1c2FnZSIsImluZ3JlZGllbnRzIiwiaW1hZ2VVcmwiLCJzdGF0dXMiLCJkZWZhdWx0IiwiY3JlYXRlZEF0IiwiZGVmYXVsdE5vdyIsImFydGljbGVzIiwidGl0bGUiLCJjb250ZW50IiwiaXNGZWF0dXJlZCIsInZpZXdDb3VudCJdLCJzb3VyY2VSb290IjoiIn0=\n//# sourceURL=webpack-internal:///(rsc)/./src/lib/db/schema.ts\n");

/***/ })

};
;

// load runtime
var __webpack_require__ = require("../../../webpack-runtime.js");
__webpack_require__.C(exports);
var __webpack_exec__ = (moduleId) => (__webpack_require__(__webpack_require__.s = moduleId))
var __webpack_exports__ = __webpack_require__.X(0, ["vendor-chunks/next","vendor-chunks/drizzle-orm","vendor-chunks/postgres"], () => (__webpack_exec__("(rsc)/./node_modules/next/dist/build/webpack/loaders/next-app-loader.js?name=app%2Fapi%2Farticles%2Froute&page=%2Fapi%2Farticles%2Froute&appPaths=&pagePath=private-next-app-dir%2Fapi%2Farticles%2Froute.ts&appDir=C%3A%5CUsers%5Cprofi%5CCascadeProjects%5Csehapostmart%5Csrc%5Capp&pageExtensions=tsx&pageExtensions=ts&pageExtensions=jsx&pageExtensions=js&rootDir=C%3A%5CUsers%5Cprofi%5CCascadeProjects%5Csehapostmart&isDev=true&tsconfigPath=tsconfig.json&basePath=&assetPrefix=&nextConfigOutput=&preferredRegion=&middlewareConfig=e30%3D!")));
module.exports = __webpack_exports__;

})();