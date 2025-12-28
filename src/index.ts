#!/usr/bin/env node

import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
	CallToolRequestSchema,
	ListToolsRequestSchema,
	ListResourcesRequestSchema,
	ReadResourceRequestSchema,
	ErrorCode,
	McpError,
} from "@modelcontextprotocol/sdk/types.js";

import { ParseClient } from "./parse-client.js";
import { getTools, handleToolCall } from "./tools/index.js";
import { getResources, handleResourceRead } from "./resources/index.js";

const server = new Server(
	{
		name: "parse-mcp-server",
		version: "1.0.0",
	},
	{
		capabilities: {
			tools: {},
			resources: {},
		},
	}
);

// Initialize Parse client
const parseClient = new ParseClient({
	serverURL: process.env.PARSE_SERVER_URL || "http://localhost:1337/parse",
	appId: process.env.PARSE_APP_ID || "",
	javascriptKey: process.env.PARSE_JAVASCRIPT_KEY,
	masterKey: process.env.PARSE_MASTER_KEY,
});

// List available tools
server.setRequestHandler(ListToolsRequestSchema, async () => {
	return { tools: getTools() };
});

// Handle tool calls
server.setRequestHandler(CallToolRequestSchema, async (request) => {
	const { name, arguments: args } = request.params;

	try {
		const result = await handleToolCall(parseClient, name, args || {});
		return {
			content: [
				{
					type: "text",
					text:
						typeof result === "string"
							? result
							: JSON.stringify(result, null, 2),
				},
			],
		};
	} catch (error) {
		const errorMessage = error instanceof Error ? error.message : String(error);
		throw new McpError(ErrorCode.InternalError, `Parse error: ${errorMessage}`);
	}
});

// List available resources
server.setRequestHandler(ListResourcesRequestSchema, async () => {
	return { resources: getResources() };
});

// Read resource content
server.setRequestHandler(ReadResourceRequestSchema, async (request) => {
	const { uri } = request.params;

	try {
		const content = handleResourceRead(uri);
		return {
			contents: [
				{
					uri,
					mimeType: "text/markdown",
					text: content,
				},
			],
		};
	} catch (error) {
		const errorMessage = error instanceof Error ? error.message : String(error);
		throw new McpError(ErrorCode.InvalidRequest, errorMessage);
	}
});

// Start server
async function main() {
	const transport = new StdioServerTransport();
	await server.connect(transport);
	console.error("Parse MCP Server running on stdio");
}

main().catch((error) => {
	console.error("Fatal error:", error);
	process.exit(1);
});
