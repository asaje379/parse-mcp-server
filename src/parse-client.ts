import Parse from "parse/node.js";

export interface ParseClientConfig {
	serverURL: string;
	appId: string;
	javascriptKey?: string;
	masterKey?: string;
}

export class ParseClient {
	private config: ParseClientConfig;
	private initialized: boolean = false;

	constructor(config: ParseClientConfig) {
		this.config = config;
		this.initialize();
	}

	private initialize(): void {
		if (this.initialized) return;

		Parse.initialize(
			this.config.appId,
			this.config.javascriptKey || undefined,
			this.config.masterKey || undefined
		);
		Parse.serverURL = this.config.serverURL;
		this.initialized = true;
	}

	// ==================== OBJECTS ====================

	async createObject(
		className: string,
		data: Record<string, unknown>
	): Promise<Parse.Object> {
		const ParseClass = Parse.Object.extend(className);
		const object = new ParseClass();

		for (const [key, value] of Object.entries(data)) {
			object.set(key, value);
		}

		return await object.save(null, { useMasterKey: !!this.config.masterKey });
	}

	async getObject(
		className: string,
		objectId: string,
		include?: string[]
	): Promise<Parse.Object | undefined> {
		const ParseClass = Parse.Object.extend(className);
		const query = new Parse.Query(ParseClass);

		if (include && include.length > 0) {
			include.forEach((field) => query.include(field));
		}

		return await query.get(objectId, { useMasterKey: !!this.config.masterKey });
	}

	async updateObject(
		className: string,
		objectId: string,
		data: Record<string, unknown>
	): Promise<Parse.Object> {
		const ParseClass = Parse.Object.extend(className);
		const object = new ParseClass();
		object.id = objectId;

		for (const [key, value] of Object.entries(data)) {
			object.set(key, value);
		}

		return await object.save(null, { useMasterKey: !!this.config.masterKey });
	}

	async deleteObject(className: string, objectId: string): Promise<void> {
		const ParseClass = Parse.Object.extend(className);
		const object = new ParseClass();
		object.id = objectId;
		await object.destroy({ useMasterKey: !!this.config.masterKey });
	}

	async queryObjects(
		className: string,
		options: {
			where?: Record<string, unknown>;
			order?: string;
			limit?: number;
			skip?: number;
			include?: string[];
			select?: string[];
			count?: boolean;
		} = {}
	): Promise<{ results: Parse.Object[]; count?: number }> {
		const ParseClass = Parse.Object.extend(className);
		const query = new Parse.Query(ParseClass);

		// Apply where conditions
		if (options.where) {
			this.applyWhereConditions(query, options.where);
		}

		// Apply ordering
		if (options.order) {
			if (options.order.startsWith("-")) {
				query.descending(options.order.substring(1));
			} else {
				query.ascending(options.order);
			}
		}

		// Apply limit and skip
		if (options.limit !== undefined) {
			query.limit(options.limit);
		}
		if (options.skip !== undefined) {
			query.skip(options.skip);
		}

		// Apply include
		if (options.include && options.include.length > 0) {
			options.include.forEach((field) => query.include(field));
		}

		// Apply select
		if (options.select && options.select.length > 0) {
			query.select(...options.select);
		}

		// Execute query
		if (options.count) {
			query.withCount();
			const response = (await query.find({
				useMasterKey: !!this.config.masterKey,
			})) as unknown as { results: Parse.Object[]; count: number };
			return response;
		}

		const results = await query.find({ useMasterKey: !!this.config.masterKey });
		return { results };
	}

	private applyWhereConditions(
		query: Parse.Query<Parse.Object>,
		where: Record<string, unknown>
	): void {
		for (const [key, value] of Object.entries(where)) {
			if (
				typeof value === "object" &&
				value !== null &&
				!Array.isArray(value)
			) {
				const conditions = value as Record<string, unknown>;
				for (const [op, val] of Object.entries(conditions)) {
					switch (op) {
						case "$eq":
							query.equalTo(key, val);
							break;
						case "$ne":
							query.notEqualTo(key, val);
							break;
						case "$lt":
							query.lessThan(key, val);
							break;
						case "$lte":
							query.lessThanOrEqualTo(key, val);
							break;
						case "$gt":
							query.greaterThan(key, val);
							break;
						case "$gte":
							query.greaterThanOrEqualTo(key, val);
							break;
						case "$in":
							query.containedIn(key, val as unknown[]);
							break;
						case "$nin":
							query.notContainedIn(key, val as unknown[]);
							break;
						case "$exists":
							if (val) {
								query.exists(key);
							} else {
								query.doesNotExist(key);
							}
							break;
						case "$regex":
							query.matches(key, new RegExp(val as string));
							break;
						case "$contains":
							query.contains(key, val as string);
							break;
						case "$startsWith":
							query.startsWith(key, val as string);
							break;
						case "$endsWith":
							query.endsWith(key, val as string);
							break;
						default:
							query.equalTo(key, value);
					}
				}
			} else {
				query.equalTo(key, value);
			}
		}
	}

	// ==================== USERS ====================

	async signUp(
		username: string,
		password: string,
		email?: string,
		additionalFields?: Record<string, unknown>
	): Promise<Parse.User> {
		const user = new Parse.User();
		user.set("username", username);
		user.set("password", password);
		if (email) {
			user.set("email", email);
		}
		if (additionalFields) {
			for (const [key, value] of Object.entries(additionalFields)) {
				user.set(key, value);
			}
		}
		return await user.signUp();
	}

	async logIn(username: string, password: string): Promise<Parse.User> {
		return await Parse.User.logIn(username, password);
	}

	async logOut(): Promise<void> {
		await Parse.User.logOut();
	}

	getCurrentUser(): Parse.User | undefined {
		return Parse.User.current() || undefined;
	}

	async updateUser(
		userId: string,
		data: Record<string, unknown>
	): Promise<Parse.User> {
		const query = new Parse.Query(Parse.User);
		const user = await query.get(userId, {
			useMasterKey: !!this.config.masterKey,
		});

		for (const [key, value] of Object.entries(data)) {
			user.set(key, value);
		}

		return await user.save(null, { useMasterKey: !!this.config.masterKey });
	}

	async deleteUser(userId: string): Promise<void> {
		const query = new Parse.Query(Parse.User);
		const user = await query.get(userId, {
			useMasterKey: !!this.config.masterKey,
		});
		await user.destroy({ useMasterKey: !!this.config.masterKey });
	}

	async requestPasswordReset(email: string): Promise<void> {
		await Parse.User.requestPasswordReset(email);
	}

	async queryUsers(
		options: {
			where?: Record<string, unknown>;
			order?: string;
			limit?: number;
			skip?: number;
		} = {}
	): Promise<Parse.User[]> {
		const query = new Parse.Query(Parse.User);

		if (options.where) {
			this.applyWhereConditions(
				query as Parse.Query<Parse.Object>,
				options.where
			);
		}

		if (options.order) {
			if (options.order.startsWith("-")) {
				query.descending(options.order.substring(1));
			} else {
				query.ascending(options.order);
			}
		}

		if (options.limit !== undefined) {
			query.limit(options.limit);
		}
		if (options.skip !== undefined) {
			query.skip(options.skip);
		}

		return await query.find({ useMasterKey: !!this.config.masterKey });
	}

	// ==================== FILES ====================

	async uploadFile(
		name: string,
		data: string,
		contentType?: string
	): Promise<Parse.File> {
		const file = new Parse.File(name, { base64: data }, contentType);
		return await file.save({ useMasterKey: !!this.config.masterKey });
	}

	async deleteFile(name: string): Promise<void> {
		const file = new Parse.File(name, { base64: "" });
		await file.destroy({ useMasterKey: !!this.config.masterKey });
	}

	// ==================== ROLES ====================

	async createRole(name: string, acl?: Parse.ACL): Promise<Parse.Role> {
		const roleACL = acl || new Parse.ACL();
		if (!acl) {
			roleACL.setPublicReadAccess(true);
		}
		const role = new Parse.Role(name, roleACL);
		return await role.save(null, { useMasterKey: !!this.config.masterKey });
	}

	async getRole(name: string): Promise<Parse.Role | undefined> {
		const query = new Parse.Query(Parse.Role);
		query.equalTo("name", name);
		return (
			(await query.first({ useMasterKey: !!this.config.masterKey })) ||
			undefined
		);
	}

	async addUsersToRole(
		roleName: string,
		userIds: string[]
	): Promise<Parse.Role> {
		const role = await this.getRole(roleName);
		if (!role) {
			throw new Error(`Role "${roleName}" not found`);
		}

		const users: Parse.User[] = [];
		for (const userId of userIds) {
			const user = new Parse.User();
			user.id = userId;
			users.push(user);
		}

		role.getUsers().add(users);
		return await role.save(null, { useMasterKey: !!this.config.masterKey });
	}

	async removeUsersFromRole(
		roleName: string,
		userIds: string[]
	): Promise<Parse.Role> {
		const role = await this.getRole(roleName);
		if (!role) {
			throw new Error(`Role "${roleName}" not found`);
		}

		const users: Parse.User[] = [];
		for (const userId of userIds) {
			const user = new Parse.User();
			user.id = userId;
			users.push(user);
		}

		role.getUsers().remove(users);
		return await role.save(null, { useMasterKey: !!this.config.masterKey });
	}

	async queryRoles(): Promise<Parse.Role[]> {
		const query = new Parse.Query(Parse.Role);
		return await query.find({ useMasterKey: !!this.config.masterKey });
	}

	// ==================== SCHEMA ====================

	async getSchema(className: string): Promise<Parse.Schema> {
		const schema = new Parse.Schema(className);
		return await schema.get({ useMasterKey: !!this.config.masterKey });
	}

	async getAllSchemas(): Promise<Parse.Schema[]> {
		return await Parse.Schema.all({ useMasterKey: !!this.config.masterKey });
	}

	async createClass(
		className: string,
		fields?: Record<string, { type: string; targetClass?: string }>
	): Promise<Parse.Schema> {
		const schema = new Parse.Schema(className);

		if (fields) {
			for (const [fieldName, fieldDef] of Object.entries(fields)) {
				switch (fieldDef.type.toLowerCase()) {
					case "string":
						schema.addString(fieldName);
						break;
					case "number":
						schema.addNumber(fieldName);
						break;
					case "boolean":
						schema.addBoolean(fieldName);
						break;
					case "date":
						schema.addDate(fieldName);
						break;
					case "file":
						schema.addFile(fieldName);
						break;
					case "geopoint":
						schema.addGeoPoint(fieldName);
						break;
					case "polygon":
						schema.addPolygon(fieldName);
						break;
					case "array":
						schema.addArray(fieldName);
						break;
					case "object":
						schema.addObject(fieldName);
						break;
					case "pointer":
						if (fieldDef.targetClass) {
							schema.addPointer(fieldName, fieldDef.targetClass);
						}
						break;
					case "relation":
						if (fieldDef.targetClass) {
							schema.addRelation(fieldName, fieldDef.targetClass);
						}
						break;
				}
			}
		}

		return await schema.save({ useMasterKey: !!this.config.masterKey });
	}

	async addField(
		className: string,
		fieldName: string,
		fieldType: string,
		targetClass?: string
	): Promise<Parse.Schema> {
		const schema = new Parse.Schema(className);

		switch (fieldType.toLowerCase()) {
			case "string":
				schema.addString(fieldName);
				break;
			case "number":
				schema.addNumber(fieldName);
				break;
			case "boolean":
				schema.addBoolean(fieldName);
				break;
			case "date":
				schema.addDate(fieldName);
				break;
			case "file":
				schema.addFile(fieldName);
				break;
			case "geopoint":
				schema.addGeoPoint(fieldName);
				break;
			case "polygon":
				schema.addPolygon(fieldName);
				break;
			case "array":
				schema.addArray(fieldName);
				break;
			case "object":
				schema.addObject(fieldName);
				break;
			case "pointer":
				if (targetClass) {
					schema.addPointer(fieldName, targetClass);
				}
				break;
			case "relation":
				if (targetClass) {
					schema.addRelation(fieldName, targetClass);
				}
				break;
		}

		return await schema.update({ useMasterKey: !!this.config.masterKey });
	}

	async deleteField(
		className: string,
		fieldName: string
	): Promise<Parse.Schema> {
		const schema = new Parse.Schema(className);
		schema.deleteField(fieldName);
		return await schema.update({ useMasterKey: !!this.config.masterKey });
	}

	async deleteClass(className: string): Promise<void> {
		const schema = new Parse.Schema(className);
		await schema.delete({ useMasterKey: !!this.config.masterKey });
	}

	// ==================== CONFIG ====================

	async getConfig(): Promise<Parse.Config> {
		return await Parse.Config.get({ useMasterKey: !!this.config.masterKey });
	}

	async setConfig(params: Record<string, unknown>): Promise<boolean> {
		return await Parse.Config.save(params, {
			useMasterKey: !!this.config.masterKey,
		});
	}

	// ==================== CLOUD CODE ====================

	async runCloudFunction(
		name: string,
		params?: Record<string, unknown>
	): Promise<unknown> {
		return await Parse.Cloud.run(name, params, {
			useMasterKey: !!this.config.masterKey,
		});
	}

	// ==================== AGGREGATION ====================

	async aggregate(
		className: string,
		pipeline: Record<string, unknown>[]
	): Promise<unknown[]> {
		const ParseClass = Parse.Object.extend(className);
		const query = new Parse.Query(ParseClass);
		return await query.aggregate(pipeline, {
			useMasterKey: !!this.config.masterKey,
		});
	}

	async distinct(
		className: string,
		field: string,
		where?: Record<string, unknown>
	): Promise<unknown[]> {
		const ParseClass = Parse.Object.extend(className);
		const query = new Parse.Query(ParseClass);

		if (where) {
			this.applyWhereConditions(query, where);
		}

		return await query.distinct(field, {
			useMasterKey: !!this.config.masterKey,
		});
	}

	// ==================== ACL ====================

	createACL(permissions?: {
		public?: { read?: boolean; write?: boolean };
		users?: Record<string, { read?: boolean; write?: boolean }>;
		roles?: Record<string, { read?: boolean; write?: boolean }>;
	}): Parse.ACL {
		const acl = new Parse.ACL();

		if (permissions?.public) {
			if (permissions.public.read !== undefined) {
				acl.setPublicReadAccess(permissions.public.read);
			}
			if (permissions.public.write !== undefined) {
				acl.setPublicWriteAccess(permissions.public.write);
			}
		}

		if (permissions?.users) {
			for (const [userId, perms] of Object.entries(permissions.users)) {
				if (perms.read !== undefined) {
					acl.setReadAccess(userId, perms.read);
				}
				if (perms.write !== undefined) {
					acl.setWriteAccess(userId, perms.write);
				}
			}
		}

		if (permissions?.roles) {
			for (const [roleName, perms] of Object.entries(permissions.roles)) {
				if (perms.read !== undefined) {
					acl.setRoleReadAccess(roleName, perms.read);
				}
				if (perms.write !== undefined) {
					acl.setRoleWriteAccess(roleName, perms.write);
				}
			}
		}

		return acl;
	}

	async setObjectACL(
		className: string,
		objectId: string,
		permissions: {
			public?: { read?: boolean; write?: boolean };
			users?: Record<string, { read?: boolean; write?: boolean }>;
			roles?: Record<string, { read?: boolean; write?: boolean }>;
		}
	): Promise<Parse.Object> {
		const ParseClass = Parse.Object.extend(className);
		const object = new ParseClass();
		object.id = objectId;

		const acl = this.createACL(permissions);
		object.setACL(acl);

		return await object.save(null, { useMasterKey: !!this.config.masterKey });
	}

	// ==================== POINTERS & RELATIONS ====================

	createPointer(className: string, objectId: string): Parse.Object {
		const ParseClass = Parse.Object.extend(className);
		const pointer = new ParseClass();
		pointer.id = objectId;
		return pointer;
	}

	async addRelation(
		className: string,
		objectId: string,
		relationField: string,
		targetClassName: string,
		targetIds: string[]
	): Promise<Parse.Object> {
		const ParseClass = Parse.Object.extend(className);
		const object = new ParseClass();
		object.id = objectId;

		const relation = object.relation(relationField);
		for (const targetId of targetIds) {
			const target = this.createPointer(targetClassName, targetId);
			relation.add(target);
		}

		return await object.save(null, { useMasterKey: !!this.config.masterKey });
	}

	async removeRelation(
		className: string,
		objectId: string,
		relationField: string,
		targetClassName: string,
		targetIds: string[]
	): Promise<Parse.Object> {
		const ParseClass = Parse.Object.extend(className);
		const object = new ParseClass();
		object.id = objectId;

		const relation = object.relation(relationField);
		for (const targetId of targetIds) {
			const target = this.createPointer(targetClassName, targetId);
			relation.remove(target);
		}

		return await object.save(null, { useMasterKey: !!this.config.masterKey });
	}

	async queryRelation(
		className: string,
		objectId: string,
		relationField: string
	): Promise<Parse.Object[]> {
		const ParseClass = Parse.Object.extend(className);
		const query = new Parse.Query(ParseClass);
		const object = await query.get(objectId, {
			useMasterKey: !!this.config.masterKey,
		});

		const relation = object.relation(relationField);
		const relationQuery = relation.query();
		return await relationQuery.find({ useMasterKey: !!this.config.masterKey });
	}

	// ==================== BATCH OPERATIONS ====================

	async saveAll(objects: Parse.Object[]): Promise<Parse.Object[]> {
		return await Parse.Object.saveAll(objects, {
			useMasterKey: !!this.config.masterKey,
		});
	}

	async destroyAll(objects: Parse.Object[]): Promise<Parse.Object[]> {
		return await Parse.Object.destroyAll(objects, {
			useMasterKey: !!this.config.masterKey,
		});
	}

	async fetchAll(objects: Parse.Object[]): Promise<Parse.Object[]> {
		return await Parse.Object.fetchAll(objects, {
			useMasterKey: !!this.config.masterKey,
		});
	}

	// ==================== GEOPOINT ====================

	createGeoPoint(latitude: number, longitude: number): Parse.GeoPoint {
		return new Parse.GeoPoint(latitude, longitude);
	}

	async queryNear(
		className: string,
		field: string,
		point: Parse.GeoPoint,
		options?: {
			maxDistance?: number;
			limit?: number;
		}
	): Promise<Parse.Object[]> {
		const ParseClass = Parse.Object.extend(className);
		const query = new Parse.Query(ParseClass);

		query.near(field, point);

		if (options?.maxDistance !== undefined) {
			query.withinKilometers(field, point, options.maxDistance);
		}

		if (options?.limit !== undefined) {
			query.limit(options.limit);
		}

		return await query.find({ useMasterKey: !!this.config.masterKey });
	}

	async queryWithinBox(
		className: string,
		field: string,
		southwest: Parse.GeoPoint,
		northeast: Parse.GeoPoint
	): Promise<Parse.Object[]> {
		const ParseClass = Parse.Object.extend(className);
		const query = new Parse.Query(ParseClass);

		query.withinGeoBox(field, southwest, northeast);

		return await query.find({ useMasterKey: !!this.config.masterKey });
	}
}
