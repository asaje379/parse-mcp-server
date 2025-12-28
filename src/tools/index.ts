import { Tool } from "@modelcontextprotocol/sdk/types.js";
import { ParseClient } from "../parse-client.js";

// Tool definitions
export function getTools(): Tool[] {
	return [
		// ==================== OBJECTS ====================
		{
			name: "create-object",
			description:
				"Create a new object in a Parse class. The object will be saved to the database immediately.",
			inputSchema: {
				type: "object",
				properties: {
					className: {
						type: "string",
						description:
							"The name of the Parse class (e.g., 'GameScore', 'Post', 'Comment')",
					},
					data: {
						type: "object",
						description: "Key-value pairs of the object data to save",
						additionalProperties: true,
					},
				},
				required: ["className", "data"],
			},
		},
		{
			name: "get-object",
			description: "Retrieve a single object by its ID from a Parse class",
			inputSchema: {
				type: "object",
				properties: {
					className: {
						type: "string",
						description: "The name of the Parse class",
					},
					objectId: {
						type: "string",
						description: "The unique ID of the object to retrieve",
					},
					include: {
						type: "array",
						items: { type: "string" },
						description: "Array of pointer fields to include (populate)",
					},
				},
				required: ["className", "objectId"],
			},
		},
		{
			name: "update-object",
			description: "Update an existing object in a Parse class",
			inputSchema: {
				type: "object",
				properties: {
					className: {
						type: "string",
						description: "The name of the Parse class",
					},
					objectId: {
						type: "string",
						description: "The unique ID of the object to update",
					},
					data: {
						type: "object",
						description: "Key-value pairs of fields to update",
						additionalProperties: true,
					},
				},
				required: ["className", "objectId", "data"],
			},
		},
		{
			name: "delete-object",
			description: "Delete an object from a Parse class by its ID",
			inputSchema: {
				type: "object",
				properties: {
					className: {
						type: "string",
						description: "The name of the Parse class",
					},
					objectId: {
						type: "string",
						description: "The unique ID of the object to delete",
					},
				},
				required: ["className", "objectId"],
			},
		},
		{
			name: "query-objects",
			description:
				"Query objects from a Parse class with filters, sorting, and pagination. Supports MongoDB-style query operators.",
			inputSchema: {
				type: "object",
				properties: {
					className: {
						type: "string",
						description: "The name of the Parse class to query",
					},
					where: {
						type: "object",
						description:
							"Query filters using MongoDB-style operators ($eq, $ne, $lt, $lte, $gt, $gte, $in, $nin, $exists, $regex, $contains, $startsWith, $endsWith)",
						additionalProperties: true,
					},
					order: {
						type: "string",
						description:
							"Field to sort by. Prefix with '-' for descending order (e.g., '-createdAt')",
					},
					limit: {
						type: "number",
						description: "Maximum number of results to return (default: 100)",
					},
					skip: {
						type: "number",
						description: "Number of results to skip for pagination",
					},
					include: {
						type: "array",
						items: { type: "string" },
						description: "Array of pointer fields to include (populate)",
					},
					select: {
						type: "array",
						items: { type: "string" },
						description: "Array of fields to return (projection)",
					},
					count: {
						type: "boolean",
						description: "Include total count of matching objects",
					},
				},
				required: ["className"],
			},
		},

		// ==================== USERS ====================
		{
			name: "signup-user",
			description:
				"Register a new user account. Username and password are required.",
			inputSchema: {
				type: "object",
				properties: {
					username: {
						type: "string",
						description: "The username for the new account",
					},
					password: {
						type: "string",
						description: "The password for the new account",
					},
					email: {
						type: "string",
						description: "Optional email address",
					},
					additionalFields: {
						type: "object",
						description: "Additional custom fields to set on the user",
						additionalProperties: true,
					},
				},
				required: ["username", "password"],
			},
		},
		{
			name: "login-user",
			description: "Authenticate a user with username and password",
			inputSchema: {
				type: "object",
				properties: {
					username: {
						type: "string",
						description: "The username",
					},
					password: {
						type: "string",
						description: "The password",
					},
				},
				required: ["username", "password"],
			},
		},
		{
			name: "logout-user",
			description: "Log out the currently authenticated user",
			inputSchema: {
				type: "object",
				properties: {},
			},
		},
		{
			name: "get-current-user",
			description: "Get the currently authenticated user",
			inputSchema: {
				type: "object",
				properties: {},
			},
		},
		{
			name: "update-user",
			description: "Update a user's information",
			inputSchema: {
				type: "object",
				properties: {
					userId: {
						type: "string",
						description: "The user's objectId",
					},
					data: {
						type: "object",
						description: "Fields to update",
						additionalProperties: true,
					},
				},
				required: ["userId", "data"],
			},
		},
		{
			name: "delete-user",
			description: "Delete a user account",
			inputSchema: {
				type: "object",
				properties: {
					userId: {
						type: "string",
						description: "The user's objectId to delete",
					},
				},
				required: ["userId"],
			},
		},
		{
			name: "request-password-reset",
			description: "Send a password reset email to a user",
			inputSchema: {
				type: "object",
				properties: {
					email: {
						type: "string",
						description: "The email address of the user",
					},
				},
				required: ["email"],
			},
		},
		{
			name: "query-users",
			description: "Query user accounts with filters",
			inputSchema: {
				type: "object",
				properties: {
					where: {
						type: "object",
						description: "Query filters",
						additionalProperties: true,
					},
					order: {
						type: "string",
						description: "Field to sort by",
					},
					limit: {
						type: "number",
						description: "Maximum number of results",
					},
					skip: {
						type: "number",
						description: "Number of results to skip",
					},
				},
			},
		},

		// ==================== FILES ====================
		{
			name: "upload-file",
			description: "Upload a file to Parse. Provide base64-encoded content.",
			inputSchema: {
				type: "object",
				properties: {
					name: {
						type: "string",
						description: "Filename with extension (e.g., 'image.png')",
					},
					base64Data: {
						type: "string",
						description: "Base64-encoded file content",
					},
					contentType: {
						type: "string",
						description: "MIME type of the file (e.g., 'image/png')",
					},
				},
				required: ["name", "base64Data"],
			},
		},
		{
			name: "delete-file",
			description: "Delete a file from Parse storage",
			inputSchema: {
				type: "object",
				properties: {
					name: {
						type: "string",
						description: "The filename to delete",
					},
				},
				required: ["name"],
			},
		},

		// ==================== ROLES ====================
		{
			name: "create-role",
			description: "Create a new role for role-based access control",
			inputSchema: {
				type: "object",
				properties: {
					name: {
						type: "string",
						description: "The name of the role (e.g., 'Admin', 'Moderator')",
					},
				},
				required: ["name"],
			},
		},
		{
			name: "get-role",
			description: "Get information about a role",
			inputSchema: {
				type: "object",
				properties: {
					name: {
						type: "string",
						description: "The name of the role",
					},
				},
				required: ["name"],
			},
		},
		{
			name: "add-users-to-role",
			description: "Add users to a role",
			inputSchema: {
				type: "object",
				properties: {
					roleName: {
						type: "string",
						description: "The name of the role",
					},
					userIds: {
						type: "array",
						items: { type: "string" },
						description: "Array of user objectIds to add",
					},
				},
				required: ["roleName", "userIds"],
			},
		},
		{
			name: "remove-users-from-role",
			description: "Remove users from a role",
			inputSchema: {
				type: "object",
				properties: {
					roleName: {
						type: "string",
						description: "The name of the role",
					},
					userIds: {
						type: "array",
						items: { type: "string" },
						description: "Array of user objectIds to remove",
					},
				},
				required: ["roleName", "userIds"],
			},
		},
		{
			name: "query-roles",
			description: "List all roles",
			inputSchema: {
				type: "object",
				properties: {},
			},
		},

		// ==================== SCHEMA ====================
		{
			name: "get-schema",
			description: "Get the schema definition for a Parse class",
			inputSchema: {
				type: "object",
				properties: {
					className: {
						type: "string",
						description: "The name of the class",
					},
				},
				required: ["className"],
			},
		},
		{
			name: "get-all-schemas",
			description: "Get all class schemas in the Parse application",
			inputSchema: {
				type: "object",
				properties: {},
			},
		},
		{
			name: "create-class",
			description: "Create a new Parse class with optional field definitions",
			inputSchema: {
				type: "object",
				properties: {
					className: {
						type: "string",
						description: "The name of the new class",
					},
					fields: {
						type: "object",
						description:
							"Field definitions. Each field should have 'type' and optionally 'targetClass' for pointers/relations",
						additionalProperties: {
							type: "object",
							properties: {
								type: {
									type: "string",
									enum: [
										"String",
										"Number",
										"Boolean",
										"Date",
										"File",
										"GeoPoint",
										"Polygon",
										"Array",
										"Object",
										"Pointer",
										"Relation",
									],
								},
								targetClass: {
									type: "string",
									description: "Target class for Pointer or Relation types",
								},
							},
							required: ["type"],
						},
					},
				},
				required: ["className"],
			},
		},
		{
			name: "add-field",
			description: "Add a new field to an existing Parse class",
			inputSchema: {
				type: "object",
				properties: {
					className: {
						type: "string",
						description: "The name of the class",
					},
					fieldName: {
						type: "string",
						description: "The name of the new field",
					},
					fieldType: {
						type: "string",
						enum: [
							"String",
							"Number",
							"Boolean",
							"Date",
							"File",
							"GeoPoint",
							"Polygon",
							"Array",
							"Object",
							"Pointer",
							"Relation",
						],
						description: "The type of the field",
					},
					targetClass: {
						type: "string",
						description: "Target class for Pointer or Relation types",
					},
				},
				required: ["className", "fieldName", "fieldType"],
			},
		},
		{
			name: "delete-field",
			description:
				"Delete a field from a Parse class (WARNING: This will delete all data in that field!)",
			inputSchema: {
				type: "object",
				properties: {
					className: {
						type: "string",
						description: "The name of the class",
					},
					fieldName: {
						type: "string",
						description: "The name of the field to delete",
					},
				},
				required: ["className", "fieldName"],
			},
		},
		{
			name: "delete-class",
			description:
				"Delete an entire Parse class (WARNING: This will delete all objects in the class!)",
			inputSchema: {
				type: "object",
				properties: {
					className: {
						type: "string",
						description: "The name of the class to delete",
					},
				},
				required: ["className"],
			},
		},

		// ==================== CONFIG ====================
		{
			name: "get-config",
			description: "Get Parse Config parameters for remote app configuration",
			inputSchema: {
				type: "object",
				properties: {},
			},
		},
		{
			name: "set-config",
			description: "Set Parse Config parameters (requires masterKey)",
			inputSchema: {
				type: "object",
				properties: {
					params: {
						type: "object",
						description: "Key-value pairs to set in the config",
						additionalProperties: true,
					},
				},
				required: ["params"],
			},
		},

		// ==================== CLOUD CODE ====================
		{
			name: "run-cloud-function",
			description: "Execute a Cloud Code function defined on the Parse Server",
			inputSchema: {
				type: "object",
				properties: {
					functionName: {
						type: "string",
						description: "The name of the Cloud Code function",
					},
					params: {
						type: "object",
						description: "Parameters to pass to the function",
						additionalProperties: true,
					},
				},
				required: ["functionName"],
			},
		},

		// ==================== AGGREGATION ====================
		{
			name: "aggregate",
			description:
				"Run an aggregation pipeline on a Parse class (similar to MongoDB aggregation)",
			inputSchema: {
				type: "object",
				properties: {
					className: {
						type: "string",
						description: "The name of the class",
					},
					pipeline: {
						type: "array",
						description:
							"Array of aggregation stages ($match, $group, $project, $sort, etc.)",
						items: { type: "object" },
					},
				},
				required: ["className", "pipeline"],
			},
		},
		{
			name: "distinct",
			description: "Get distinct values for a field in a Parse class",
			inputSchema: {
				type: "object",
				properties: {
					className: {
						type: "string",
						description: "The name of the class",
					},
					field: {
						type: "string",
						description: "The field to get distinct values for",
					},
					where: {
						type: "object",
						description: "Optional filter conditions",
						additionalProperties: true,
					},
				},
				required: ["className", "field"],
			},
		},

		// ==================== ACL ====================
		{
			name: "set-object-acl",
			description: "Set Access Control List (ACL) permissions on an object",
			inputSchema: {
				type: "object",
				properties: {
					className: {
						type: "string",
						description: "The name of the class",
					},
					objectId: {
						type: "string",
						description: "The object's ID",
					},
					permissions: {
						type: "object",
						description: "ACL permissions configuration",
						properties: {
							public: {
								type: "object",
								properties: {
									read: { type: "boolean" },
									write: { type: "boolean" },
								},
							},
							users: {
								type: "object",
								description:
									"User-specific permissions. Keys are user objectIds",
								additionalProperties: {
									type: "object",
									properties: {
										read: { type: "boolean" },
										write: { type: "boolean" },
									},
								},
							},
							roles: {
								type: "object",
								description: "Role-specific permissions. Keys are role names",
								additionalProperties: {
									type: "object",
									properties: {
										read: { type: "boolean" },
										write: { type: "boolean" },
									},
								},
							},
						},
					},
				},
				required: ["className", "objectId", "permissions"],
			},
		},

		// ==================== RELATIONS ====================
		{
			name: "add-relation",
			description: "Add objects to a relation field",
			inputSchema: {
				type: "object",
				properties: {
					className: {
						type: "string",
						description: "The source class name",
					},
					objectId: {
						type: "string",
						description: "The source object's ID",
					},
					relationField: {
						type: "string",
						description: "The name of the relation field",
					},
					targetClassName: {
						type: "string",
						description: "The target class name",
					},
					targetIds: {
						type: "array",
						items: { type: "string" },
						description: "Array of target object IDs to add to the relation",
					},
				},
				required: [
					"className",
					"objectId",
					"relationField",
					"targetClassName",
					"targetIds",
				],
			},
		},
		{
			name: "remove-relation",
			description: "Remove objects from a relation field",
			inputSchema: {
				type: "object",
				properties: {
					className: {
						type: "string",
						description: "The source class name",
					},
					objectId: {
						type: "string",
						description: "The source object's ID",
					},
					relationField: {
						type: "string",
						description: "The name of the relation field",
					},
					targetClassName: {
						type: "string",
						description: "The target class name",
					},
					targetIds: {
						type: "array",
						items: { type: "string" },
						description:
							"Array of target object IDs to remove from the relation",
					},
				},
				required: [
					"className",
					"objectId",
					"relationField",
					"targetClassName",
					"targetIds",
				],
			},
		},
		{
			name: "query-relation",
			description: "Query objects in a relation field",
			inputSchema: {
				type: "object",
				properties: {
					className: {
						type: "string",
						description: "The source class name",
					},
					objectId: {
						type: "string",
						description: "The source object's ID",
					},
					relationField: {
						type: "string",
						description: "The name of the relation field",
					},
				},
				required: ["className", "objectId", "relationField"],
			},
		},

		// ==================== BATCH ====================
		{
			name: "batch-create",
			description: "Create multiple objects in a single batch operation",
			inputSchema: {
				type: "object",
				properties: {
					className: {
						type: "string",
						description: "The name of the class",
					},
					objects: {
						type: "array",
						items: { type: "object" },
						description: "Array of objects to create",
					},
				},
				required: ["className", "objects"],
			},
		},
		{
			name: "batch-delete",
			description: "Delete multiple objects in a single batch operation",
			inputSchema: {
				type: "object",
				properties: {
					className: {
						type: "string",
						description: "The name of the class",
					},
					objectIds: {
						type: "array",
						items: { type: "string" },
						description: "Array of object IDs to delete",
					},
				},
				required: ["className", "objectIds"],
			},
		},

		// ==================== GEOPOINT ====================
		{
			name: "query-near",
			description: "Query objects near a geographic point",
			inputSchema: {
				type: "object",
				properties: {
					className: {
						type: "string",
						description: "The name of the class",
					},
					field: {
						type: "string",
						description: "The GeoPoint field name",
					},
					latitude: {
						type: "number",
						description: "Latitude of the point",
					},
					longitude: {
						type: "number",
						description: "Longitude of the point",
					},
					maxDistanceKm: {
						type: "number",
						description: "Maximum distance in kilometers",
					},
					limit: {
						type: "number",
						description: "Maximum number of results",
					},
				},
				required: ["className", "field", "latitude", "longitude"],
			},
		},
		{
			name: "query-within-box",
			description: "Query objects within a geographic bounding box",
			inputSchema: {
				type: "object",
				properties: {
					className: {
						type: "string",
						description: "The name of the class",
					},
					field: {
						type: "string",
						description: "The GeoPoint field name",
					},
					swLatitude: {
						type: "number",
						description: "Southwest corner latitude",
					},
					swLongitude: {
						type: "number",
						description: "Southwest corner longitude",
					},
					neLatitude: {
						type: "number",
						description: "Northeast corner latitude",
					},
					neLongitude: {
						type: "number",
						description: "Northeast corner longitude",
					},
				},
				required: [
					"className",
					"field",
					"swLatitude",
					"swLongitude",
					"neLatitude",
					"neLongitude",
				],
			},
		},
	];
}

// Tool handler
export async function handleToolCall(
	client: ParseClient,
	name: string,
	args: Record<string, unknown>
): Promise<unknown> {
	switch (name) {
		// Objects
		case "create-object":
			return await client.createObject(
				args.className as string,
				args.data as Record<string, unknown>
			);

		case "get-object":
			return await client.getObject(
				args.className as string,
				args.objectId as string,
				args.include as string[] | undefined
			);

		case "update-object":
			return await client.updateObject(
				args.className as string,
				args.objectId as string,
				args.data as Record<string, unknown>
			);

		case "delete-object":
			await client.deleteObject(
				args.className as string,
				args.objectId as string
			);
			return {
				success: true,
				message: `Object ${args.objectId} deleted from ${args.className}`,
			};

		case "query-objects":
			return await client.queryObjects(args.className as string, {
				where: args.where as Record<string, unknown> | undefined,
				order: args.order as string | undefined,
				limit: args.limit as number | undefined,
				skip: args.skip as number | undefined,
				include: args.include as string[] | undefined,
				select: args.select as string[] | undefined,
				count: args.count as boolean | undefined,
			});

		// Users
		case "signup-user":
			return await client.signUp(
				args.username as string,
				args.password as string,
				args.email as string | undefined,
				args.additionalFields as Record<string, unknown> | undefined
			);

		case "login-user":
			return await client.logIn(
				args.username as string,
				args.password as string
			);

		case "logout-user":
			await client.logOut();
			return { success: true, message: "User logged out" };

		case "get-current-user":
			const currentUser = client.getCurrentUser();
			return currentUser || { message: "No user currently logged in" };

		case "update-user":
			return await client.updateUser(
				args.userId as string,
				args.data as Record<string, unknown>
			);

		case "delete-user":
			await client.deleteUser(args.userId as string);
			return { success: true, message: `User ${args.userId} deleted` };

		case "request-password-reset":
			await client.requestPasswordReset(args.email as string);
			return {
				success: true,
				message: `Password reset email sent to ${args.email}`,
			};

		case "query-users":
			return await client.queryUsers({
				where: args.where as Record<string, unknown> | undefined,
				order: args.order as string | undefined,
				limit: args.limit as number | undefined,
				skip: args.skip as number | undefined,
			});

		// Files
		case "upload-file":
			const file = await client.uploadFile(
				args.name as string,
				args.base64Data as string,
				args.contentType as string | undefined
			);
			return { name: file.name(), url: file.url() };

		case "delete-file":
			await client.deleteFile(args.name as string);
			return { success: true, message: `File ${args.name} deleted` };

		// Roles
		case "create-role":
			return await client.createRole(args.name as string);

		case "get-role":
			const role = await client.getRole(args.name as string);
			return role || { message: `Role "${args.name}" not found` };

		case "add-users-to-role":
			return await client.addUsersToRole(
				args.roleName as string,
				args.userIds as string[]
			);

		case "remove-users-from-role":
			return await client.removeUsersFromRole(
				args.roleName as string,
				args.userIds as string[]
			);

		case "query-roles":
			return await client.queryRoles();

		// Schema
		case "get-schema":
			return await client.getSchema(args.className as string);

		case "get-all-schemas":
			return await client.getAllSchemas();

		case "create-class":
			return await client.createClass(
				args.className as string,
				args.fields as
					| Record<string, { type: string; targetClass?: string }>
					| undefined
			);

		case "add-field":
			return await client.addField(
				args.className as string,
				args.fieldName as string,
				args.fieldType as string,
				args.targetClass as string | undefined
			);

		case "delete-field":
			return await client.deleteField(
				args.className as string,
				args.fieldName as string
			);

		case "delete-class":
			await client.deleteClass(args.className as string);
			return { success: true, message: `Class ${args.className} deleted` };

		// Config
		case "get-config":
			const config = await client.getConfig();
			return config.attributes;

		case "set-config":
			const saved = await client.setConfig(
				args.params as Record<string, unknown>
			);
			return {
				success: saved,
				message: saved ? "Config saved" : "Failed to save config",
			};

		// Cloud Code
		case "run-cloud-function":
			return await client.runCloudFunction(
				args.functionName as string,
				args.params as Record<string, unknown> | undefined
			);

		// Aggregation
		case "aggregate":
			return await client.aggregate(
				args.className as string,
				args.pipeline as Record<string, unknown>[]
			);

		case "distinct":
			return await client.distinct(
				args.className as string,
				args.field as string,
				args.where as Record<string, unknown> | undefined
			);

		// ACL
		case "set-object-acl":
			return await client.setObjectACL(
				args.className as string,
				args.objectId as string,
				args.permissions as {
					public?: { read?: boolean; write?: boolean };
					users?: Record<string, { read?: boolean; write?: boolean }>;
					roles?: Record<string, { read?: boolean; write?: boolean }>;
				}
			);

		// Relations
		case "add-relation":
			return await client.addRelation(
				args.className as string,
				args.objectId as string,
				args.relationField as string,
				args.targetClassName as string,
				args.targetIds as string[]
			);

		case "remove-relation":
			return await client.removeRelation(
				args.className as string,
				args.objectId as string,
				args.relationField as string,
				args.targetClassName as string,
				args.targetIds as string[]
			);

		case "query-relation":
			return await client.queryRelation(
				args.className as string,
				args.objectId as string,
				args.relationField as string
			);

		// Batch
		case "batch-create": {
			const ParseClass = (await import("parse/node.js")).default.Object.extend(
				args.className as string
			);
			const objects = (args.objects as Record<string, unknown>[]).map(
				(data) => {
					const obj = new ParseClass();
					for (const [key, value] of Object.entries(data)) {
						obj.set(key, value);
					}
					return obj;
				}
			);
			return await client.saveAll(objects);
		}

		case "batch-delete": {
			const ParseClass = (await import("parse/node.js")).default.Object.extend(
				args.className as string
			);
			const objects = (args.objectIds as string[]).map((id) => {
				const obj = new ParseClass();
				obj.id = id;
				return obj;
			});
			await client.destroyAll(objects);
			return {
				success: true,
				message: `${(args.objectIds as string[]).length} objects deleted`,
			};
		}

		// GeoPoint
		case "query-near": {
			const point = client.createGeoPoint(
				args.latitude as number,
				args.longitude as number
			);
			return await client.queryNear(
				args.className as string,
				args.field as string,
				point,
				{
					maxDistance: args.maxDistanceKm as number | undefined,
					limit: args.limit as number | undefined,
				}
			);
		}

		case "query-within-box": {
			const sw = client.createGeoPoint(
				args.swLatitude as number,
				args.swLongitude as number
			);
			const ne = client.createGeoPoint(
				args.neLatitude as number,
				args.neLongitude as number
			);
			return await client.queryWithinBox(
				args.className as string,
				args.field as string,
				sw,
				ne
			);
		}

		default:
			throw new Error(`Unknown tool: ${name}`);
	}
}
