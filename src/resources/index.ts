import { Resource } from "@modelcontextprotocol/sdk/types.js";

export function getResources(): Resource[] {
	return [
		{
			uri: "parse://docs/getting-started",
			name: "Getting Started with Parse",
			description: "Introduction to Parse Server and Parse JS SDK setup",
			mimeType: "text/markdown",
		},
		{
			uri: "parse://docs/objects",
			name: "Parse Objects",
			description:
				"Working with Parse.Object - creating, saving, updating, and deleting data",
			mimeType: "text/markdown",
		},
		{
			uri: "parse://docs/queries",
			name: "Parse Queries",
			description:
				"Querying data with Parse.Query - filters, sorting, pagination, and operators",
			mimeType: "text/markdown",
		},
		{
			uri: "parse://docs/users",
			name: "Parse Users",
			description:
				"User management - signup, login, sessions, and authentication",
			mimeType: "text/markdown",
		},
		{
			uri: "parse://docs/files",
			name: "Parse Files",
			description: "File storage and management with Parse.File",
			mimeType: "text/markdown",
		},
		{
			uri: "parse://docs/roles",
			name: "Roles and ACLs",
			description: "Role-based access control and Access Control Lists",
			mimeType: "text/markdown",
		},
		{
			uri: "parse://docs/cloud-code",
			name: "Cloud Code",
			description: "Server-side functions, triggers, and background jobs",
			mimeType: "text/markdown",
		},
		{
			uri: "parse://docs/live-queries",
			name: "Live Queries",
			description: "Real-time data subscriptions with LiveQuery",
			mimeType: "text/markdown",
		},
		{
			uri: "parse://docs/schema",
			name: "Schema Management",
			description: "Managing class schemas and field definitions",
			mimeType: "text/markdown",
		},
		{
			uri: "parse://docs/security",
			name: "Security Best Practices",
			description: "Security guidelines for Parse applications",
			mimeType: "text/markdown",
		},
		{
			uri: "parse://docs/relations",
			name: "Relations",
			description:
				"Working with relations between objects - pointers and Parse.Relation",
			mimeType: "text/markdown",
		},
		{
			uri: "parse://docs/geopoints",
			name: "GeoPoints",
			description: "Geolocation queries with Parse.GeoPoint",
			mimeType: "text/markdown",
		},
		{
			uri: "parse://docs/config",
			name: "Parse Config",
			description: "Remote app configuration with Parse.Config",
			mimeType: "text/markdown",
		},
	];
}

export function handleResourceRead(uri: string): string {
	const docs: Record<string, string> = {
		"parse://docs/getting-started": DOCS_GETTING_STARTED,
		"parse://docs/objects": DOCS_OBJECTS,
		"parse://docs/queries": DOCS_QUERIES,
		"parse://docs/users": DOCS_USERS,
		"parse://docs/files": DOCS_FILES,
		"parse://docs/roles": DOCS_ROLES,
		"parse://docs/cloud-code": DOCS_CLOUD_CODE,
		"parse://docs/live-queries": DOCS_LIVE_QUERIES,
		"parse://docs/schema": DOCS_SCHEMA,
		"parse://docs/security": DOCS_SECURITY,
		"parse://docs/relations": DOCS_RELATIONS,
		"parse://docs/geopoints": DOCS_GEOPOINTS,
		"parse://docs/config": DOCS_CONFIG,
	};

	const content = docs[uri];
	if (!content) {
		throw new Error(`Unknown resource: ${uri}`);
	}
	return content;
}

// ==================== DOCUMENTATION CONTENT ====================

const DOCS_GETTING_STARTED = `# Getting Started with Parse

## What is Parse?

Parse is an open-source backend platform that provides:
- **Database storage** (MongoDB or PostgreSQL)
- **User authentication**
- **File storage**
- **Push notifications**
- **Cloud Code** (server-side functions)
- **Live Queries** (real-time subscriptions)

## Setting Up Parse Server

### Prerequisites
- Node.js 18+
- MongoDB or PostgreSQL

### Quick Start

\`\`\`bash
# Clone the example
git clone https://github.com/parse-community/parse-server-example.git
cd parse-server-example
npm install

# Start MongoDB
mongod

# Start Parse Server
npm start
\`\`\`

### Configuration Options

\`\`\`javascript
const ParseServer = require('parse-server').ParseServer;

const api = new ParseServer({
  databaseURI: 'mongodb://localhost:27017/parse',
  appId: 'YOUR_APP_ID',
  masterKey: 'YOUR_MASTER_KEY',
  serverURL: 'http://localhost:1337/parse',
  
  // Optional
  javascriptKey: 'YOUR_JS_KEY',
  restAPIKey: 'YOUR_REST_KEY',
  cloud: './cloud/main.js',
  push: { /* push config */ },
  filesAdapter: /* file adapter */,
});
\`\`\`

## Initializing the JS SDK

\`\`\`javascript
// Browser
const Parse = require('parse');

// Node.js
const Parse = require('parse/node');

// React Native
const Parse = require('parse/react-native');

// Initialize
Parse.initialize('YOUR_APP_ID', 'YOUR_JS_KEY');
Parse.serverURL = 'http://localhost:1337/parse';
\`\`\`

## Key Concepts

1. **Objects** - Data is stored in Parse.Object instances
2. **Queries** - Use Parse.Query to retrieve data
3. **Users** - Parse.User for authentication
4. **Files** - Parse.File for file storage
5. **ACLs** - Access Control Lists for security
6. **Roles** - Group users for permissions
7. **Cloud Code** - Server-side logic
`;

const DOCS_OBJECTS = `# Parse Objects

## Creating Objects

\`\`\`javascript
// Define a class
const GameScore = Parse.Object.extend('GameScore');
const gameScore = new GameScore();

// Set fields
gameScore.set('score', 1337);
gameScore.set('playerName', 'Sean Plott');
gameScore.set('cheatMode', false);

// Save
await gameScore.save();
console.log('Created with id:', gameScore.id);
\`\`\`

## Alternative: Direct save with data

\`\`\`javascript
const gameScore = new Parse.Object('GameScore');
await gameScore.save({
  score: 1337,
  playerName: 'Sean Plott',
  cheatMode: false
});
\`\`\`

## Retrieving Objects

\`\`\`javascript
const query = new Parse.Query('GameScore');
const gameScore = await query.get('objectId123');

console.log(gameScore.get('score'));
console.log(gameScore.get('playerName'));
\`\`\`

## Updating Objects

\`\`\`javascript
const gameScore = await query.get('objectId123');
gameScore.set('score', 2000);
await gameScore.save();
\`\`\`

### Atomic Operations

\`\`\`javascript
// Increment
gameScore.increment('score');
gameScore.increment('score', 10);

// Array operations
gameScore.add('skills', 'flying');
gameScore.addUnique('skills', 'flying');
gameScore.remove('skills', 'flying');
\`\`\`

## Deleting Objects

\`\`\`javascript
await gameScore.destroy();
\`\`\`

## Data Types

Parse supports these data types:
- **String** - Text
- **Number** - Integer or float
- **Boolean** - true/false
- **Array** - JSON arrays
- **Object** - JSON objects
- **Date** - Date objects
- **File** - Parse.File
- **Pointer** - Reference to another object
- **Relation** - Many-to-many relationship
- **GeoPoint** - Latitude/longitude
- **Polygon** - Geographic polygon

## Special Fields

Every object has these automatic fields:
- \`objectId\` - Unique identifier
- \`createdAt\` - Creation timestamp
- \`updatedAt\` - Last update timestamp
- \`ACL\` - Access Control List
`;

const DOCS_QUERIES = `# Parse Queries

## Basic Query

\`\`\`javascript
const query = new Parse.Query('GameScore');
const results = await query.find();

results.forEach(obj => {
  console.log(obj.id, obj.get('score'));
});
\`\`\`

## Query Constraints

### Equality
\`\`\`javascript
query.equalTo('playerName', 'Dan Stemkoski');
query.notEqualTo('playerName', 'Michael Yabuti');
\`\`\`

### Comparisons
\`\`\`javascript
query.lessThan('score', 50);
query.lessThanOrEqualTo('score', 50);
query.greaterThan('score', 50);
query.greaterThanOrEqualTo('score', 50);
\`\`\`

### In/Not In
\`\`\`javascript
query.containedIn('playerName', ['John', 'Jane', 'Bob']);
query.notContainedIn('playerName', ['John', 'Jane']);
\`\`\`

### Exists
\`\`\`javascript
query.exists('score');
query.doesNotExist('score');
\`\`\`

### String Matching
\`\`\`javascript
query.startsWith('playerName', 'J');
query.endsWith('playerName', 'son');
query.contains('playerName', 'oh');
query.matches('playerName', /^J.*son$/i);

// Full text search
query.fullText('playerName', 'john');
\`\`\`

## Sorting

\`\`\`javascript
query.ascending('score');
query.descending('score');

// Multiple sorts
query.addAscending('playerName');
\`\`\`

## Pagination

\`\`\`javascript
query.limit(10);  // Max results
query.skip(20);   // Skip first 20

// With count
query.withCount();
const response = await query.find();
// { results: [...], count: 100 }
\`\`\`

## Selecting Fields

\`\`\`javascript
query.select('score', 'playerName');
\`\`\`

## Including Pointers

\`\`\`javascript
query.include('author');
query.include('author.profile');
query.include(['author', 'comments']);
\`\`\`

## Compound Queries

### OR
\`\`\`javascript
const query1 = new Parse.Query('GameScore');
query1.greaterThan('score', 100);

const query2 = new Parse.Query('GameScore');
query2.equalTo('cheatMode', true);

const mainQuery = Parse.Query.or(query1, query2);
\`\`\`

### AND
\`\`\`javascript
const mainQuery = Parse.Query.and(query1, query2);
\`\`\`

## Counting

\`\`\`javascript
const count = await query.count();
\`\`\`

## Aggregation

\`\`\`javascript
const pipeline = [
  { $match: { score: { $gt: 100 } } },
  { $group: { _id: '$playerName', total: { $sum: '$score' } } },
  { $sort: { total: -1 } }
];

const results = await query.aggregate(pipeline);
\`\`\`

## Distinct

\`\`\`javascript
const playerNames = await query.distinct('playerName');
\`\`\`
`;

const DOCS_USERS = `# Parse Users

## User Properties

Parse.User has these built-in fields:
- \`username\` - Required, unique
- \`password\` - Required for signup
- \`email\` - Optional, unique if set
- \`emailVerified\` - Boolean
- \`sessionToken\` - Authentication token

## Sign Up

\`\`\`javascript
const user = new Parse.User();
user.set('username', 'john_doe');
user.set('password', 'secret123');
user.set('email', 'john@example.com');

// Custom fields
user.set('phone', '123-456-7890');

try {
  await user.signUp();
  console.log('User created:', user.id);
} catch (error) {
  console.error('Signup failed:', error.message);
}
\`\`\`

## Log In

\`\`\`javascript
try {
  const user = await Parse.User.logIn('john_doe', 'secret123');
  console.log('Logged in:', user.get('username'));
} catch (error) {
  console.error('Login failed:', error.message);
}
\`\`\`

## Current User

\`\`\`javascript
const currentUser = Parse.User.current();
if (currentUser) {
  console.log('Logged in as:', currentUser.get('username'));
}
\`\`\`

## Log Out

\`\`\`javascript
await Parse.User.logOut();
\`\`\`

## Password Reset

\`\`\`javascript
await Parse.User.requestPasswordReset('john@example.com');
\`\`\`

## Email Verification

Configure in Parse Server:
\`\`\`javascript
const api = new ParseServer({
  // ...
  verifyUserEmails: true,
  emailVerifyTokenValidityDuration: 2 * 60 * 60, // 2 hours
  appName: 'My App',
  emailAdapter: {
    module: '@parse/simple-mailgun-adapter',
    options: {
      fromAddress: 'noreply@example.com',
      domain: 'example.com',
      apiKey: 'MAILGUN_API_KEY',
    }
  }
});
\`\`\`

## Updating Users

\`\`\`javascript
const user = Parse.User.current();
user.set('phone', '555-1234');
await user.save();
\`\`\`

## Querying Users

\`\`\`javascript
const query = new Parse.Query(Parse.User);
query.equalTo('email', 'john@example.com');
const user = await query.first();
\`\`\`

## Session Management

\`\`\`javascript
// Get current session
const query = new Parse.Query(Parse.Session);
query.equalTo('user', Parse.User.current());
const session = await query.first();

// Get all sessions for current user
const sessions = await query.find();
\`\`\`

## User Security

Users can only be modified by:
1. The user themselves
2. Using the Master Key
3. Through Cloud Code with elevated privileges
`;

const DOCS_FILES = `# Parse Files

## Creating Files

### From Base64
\`\`\`javascript
const base64 = 'SGVsbG8gV29ybGQh';
const file = new Parse.File('hello.txt', { base64 });
await file.save();

console.log('File URL:', file.url());
\`\`\`

### From Byte Array
\`\`\`javascript
const bytes = [0x48, 0x65, 0x6c, 0x6c, 0x6f];
const file = new Parse.File('hello.txt', bytes);
await file.save();
\`\`\`

### With Content Type
\`\`\`javascript
const file = new Parse.File('image.png', { base64: imageData }, 'image/png');
await file.save();
\`\`\`

### From Browser File Input
\`\`\`javascript
const fileInput = document.getElementById('fileInput');
const file = fileInput.files[0];
const parseFile = new Parse.File(file.name, file);
await parseFile.save();
\`\`\`

## Associating Files with Objects

\`\`\`javascript
const profile = new Parse.Object('Profile');
profile.set('avatar', parseFile);
await profile.save();
\`\`\`

## Retrieving Files

\`\`\`javascript
const query = new Parse.Query('Profile');
const profile = await query.get('objectId');
const avatar = profile.get('avatar');
console.log('Avatar URL:', avatar.url());
\`\`\`

## Deleting Files

\`\`\`javascript
await parseFile.destroy({ useMasterKey: true });
\`\`\`

Note: File deletion requires Master Key.

## File Metadata

\`\`\`javascript
const file = new Parse.File('doc.pdf', { base64: pdfData });
file.setMetadata({ author: 'John Doe' });
file.addMetadata('version', '1.0');
file.setTags({ category: 'documents' });
await file.save();
\`\`\`

## File Adapters

Parse Server supports various file storage backends:

### GridFS (MongoDB)
\`\`\`javascript
const api = new ParseServer({
  filesAdapter: {
    module: '@parse/fs-files-adapter',
    options: {
      encryptionKey: 'your-encryption-key'
    }
  }
});
\`\`\`

### Amazon S3
\`\`\`javascript
const api = new ParseServer({
  filesAdapter: {
    module: '@parse/s3-files-adapter',
    options: {
      bucket: 'my-bucket',
      region: 'us-east-1',
      bucketPrefix: 'files/',
      directAccess: true
    }
  }
});
\`\`\`

### Google Cloud Storage
\`\`\`javascript
const api = new ParseServer({
  filesAdapter: {
    module: '@parse/gcs-files-adapter',
    options: {
      projectId: 'my-project',
      bucket: 'my-bucket',
      keyFilename: '/path/to/keyfile.json'
    }
  }
});
\`\`\`
`;

const DOCS_ROLES = `# Roles and ACLs

## Access Control Lists (ACLs)

ACLs control read/write access to objects.

### Basic ACL
\`\`\`javascript
const acl = new Parse.ACL();
acl.setPublicReadAccess(true);
acl.setPublicWriteAccess(false);

const post = new Parse.Object('Post');
post.set('title', 'Hello World');
post.setACL(acl);
await post.save();
\`\`\`

### User-specific ACL
\`\`\`javascript
const acl = new Parse.ACL(Parse.User.current());
// Only current user can read/write
\`\`\`

### Mixed Permissions
\`\`\`javascript
const acl = new Parse.ACL();
acl.setReadAccess(user.id, true);
acl.setWriteAccess(user.id, true);
acl.setPublicReadAccess(true);
acl.setPublicWriteAccess(false);
\`\`\`

## Roles

Roles group users for easier permission management.

### Creating a Role
\`\`\`javascript
const roleACL = new Parse.ACL();
roleACL.setPublicReadAccess(true);

const role = new Parse.Role('Moderators', roleACL);
await role.save();
\`\`\`

### Adding Users to Roles
\`\`\`javascript
const role = await new Parse.Query(Parse.Role)
  .equalTo('name', 'Moderators')
  .first();

role.getUsers().add(user);
await role.save();
\`\`\`

### Role-based ACLs
\`\`\`javascript
const acl = new Parse.ACL();
acl.setPublicReadAccess(true);
acl.setRoleWriteAccess('Moderators', true);
acl.setRoleWriteAccess('Admins', true);

post.setACL(acl);
await post.save();
\`\`\`

### Role Hierarchy
\`\`\`javascript
// Admins inherit Moderator permissions
const adminRole = await new Parse.Query(Parse.Role)
  .equalTo('name', 'Admins')
  .first();

const modRole = await new Parse.Query(Parse.Role)
  .equalTo('name', 'Moderators')
  .first();

adminRole.getRoles().add(modRole);
await adminRole.save();
\`\`\`

## Class-Level Permissions (CLPs)

Set in Parse Dashboard or via Schema API:

\`\`\`javascript
const schema = new Parse.Schema('Post');
await schema.get();

schema.setCLP({
  find: { '*': true },
  get: { '*': true },
  create: { requiresAuthentication: true },
  update: { 'role:Moderators': true },
  delete: { 'role:Admins': true },
  addField: { 'role:Admins': true }
});

await schema.update();
\`\`\`

## Pointer Permissions

Allow automatic access based on pointer fields:

\`\`\`javascript
// In Parse Dashboard or Schema API
// Set 'author' pointer field to grant read/write access
\`\`\`

## Best Practices

1. **Default to restrictive** - Start with no public access
2. **Use roles** - Group users instead of individual permissions
3. **Server validation** - Use Cloud Code for critical checks
4. **Never trust clients** - Validate in beforeSave triggers
`;

const DOCS_CLOUD_CODE = `# Cloud Code

## Defining Functions

\`\`\`javascript
// cloud/main.js

Parse.Cloud.define('hello', async (request) => {
  return 'Hello, ' + request.params.name + '!';
});

Parse.Cloud.define('calculateTotal', async (request) => {
  const { items } = request.params;
  const total = items.reduce((sum, item) => sum + item.price, 0);
  return { total };
});
\`\`\`

## Calling Functions

\`\`\`javascript
const result = await Parse.Cloud.run('hello', { name: 'World' });
console.log(result); // 'Hello, World!'
\`\`\`

## Triggers

### beforeSave
\`\`\`javascript
Parse.Cloud.beforeSave('Post', async (request) => {
  const post = request.object;
  
  if (!post.get('title')) {
    throw new Parse.Error(400, 'Title is required');
  }
  
  // Sanitize content
  post.set('title', post.get('title').trim());
});
\`\`\`

### afterSave
\`\`\`javascript
Parse.Cloud.afterSave('Post', async (request) => {
  const post = request.object;
  
  // Send notification
  await sendNotification('New post: ' + post.get('title'));
});
\`\`\`

### beforeDelete
\`\`\`javascript
Parse.Cloud.beforeDelete('Post', async (request) => {
  const post = request.object;
  
  // Check if user can delete
  if (post.get('author').id !== request.user?.id) {
    throw new Parse.Error(403, 'Cannot delete others posts');
  }
});
\`\`\`

### afterDelete
\`\`\`javascript
Parse.Cloud.afterDelete('Post', async (request) => {
  // Clean up related comments
  const query = new Parse.Query('Comment');
  query.equalTo('post', request.object);
  const comments = await query.find({ useMasterKey: true });
  await Parse.Object.destroyAll(comments, { useMasterKey: true });
});
\`\`\`

### beforeFind
\`\`\`javascript
Parse.Cloud.beforeFind('Post', async (request) => {
  const query = request.query;
  
  // Add default filter
  query.equalTo('published', true);
  
  return query;
});
\`\`\`

## Request Object

\`\`\`javascript
Parse.Cloud.define('example', async (request) => {
  const {
    params,      // Function parameters
    user,        // Current user (if authenticated)
    master,      // Whether master key was used
    installationId,
    headers,     // HTTP headers
    ip,          // Client IP
  } = request;
  
  // Use master key
  await query.find({ useMasterKey: true });
});
\`\`\`

## Background Jobs

\`\`\`javascript
Parse.Cloud.job('cleanupOldData', async (request) => {
  const { message } = request;
  
  const query = new Parse.Query('TempData');
  query.lessThan('createdAt', new Date(Date.now() - 86400000));
  
  const objects = await query.find({ useMasterKey: true });
  await Parse.Object.destroyAll(objects, { useMasterKey: true });
  
  message('Cleaned up ' + objects.length + ' objects');
});
\`\`\`

## beforeLogin / afterLogin

\`\`\`javascript
Parse.Cloud.beforeLogin(async (request) => {
  const user = request.object;
  
  if (user.get('banned')) {
    throw new Parse.Error(403, 'Your account has been banned');
  }
});

Parse.Cloud.afterLogin(async (request) => {
  const user = request.object;
  user.set('lastLogin', new Date());
  await user.save(null, { useMasterKey: true });
});
\`\`\`
`;

const DOCS_LIVE_QUERIES = `# Live Queries

Live Queries provide real-time updates when data changes.

## Server Setup

\`\`\`javascript
const ParseServer = require('parse-server').ParseServer;
const { ParseLiveQueryServer } = require('parse-server');

const api = new ParseServer({
  // ... other config
  liveQuery: {
    classNames: ['Post', 'Comment', 'Message']
  }
});

// Start LiveQuery server
const httpServer = require('http').createServer(app);
httpServer.listen(1337);

ParseLiveQueryServer.createLiveQueryServer(httpServer);
\`\`\`

## Client Setup

\`\`\`javascript
Parse.initialize('APP_ID', 'JS_KEY');
Parse.serverURL = 'http://localhost:1337/parse';
Parse.liveQueryServerURL = 'ws://localhost:1337';
\`\`\`

## Creating a Subscription

\`\`\`javascript
const query = new Parse.Query('Message');
query.equalTo('roomId', 'room123');

const subscription = await query.subscribe();
\`\`\`

## Event Handling

### Open
\`\`\`javascript
subscription.on('open', () => {
  console.log('Subscription opened');
});
\`\`\`

### Create
\`\`\`javascript
subscription.on('create', (object) => {
  console.log('New message:', object.get('text'));
});
\`\`\`

### Update
\`\`\`javascript
subscription.on('update', (object) => {
  console.log('Message updated:', object.get('text'));
});
\`\`\`

### Enter
\`\`\`javascript
subscription.on('enter', (object) => {
  // Object now matches the query
  console.log('Object entered query:', object.id);
});
\`\`\`

### Leave
\`\`\`javascript
subscription.on('leave', (object) => {
  // Object no longer matches the query
  console.log('Object left query:', object.id);
});
\`\`\`

### Delete
\`\`\`javascript
subscription.on('delete', (object) => {
  console.log('Object deleted:', object.id);
});
\`\`\`

### Close
\`\`\`javascript
subscription.on('close', () => {
  console.log('Subscription closed');
});
\`\`\`

### Error
\`\`\`javascript
subscription.on('error', (error) => {
  console.error('Subscription error:', error);
});
\`\`\`

## Unsubscribing

\`\`\`javascript
subscription.unsubscribe();
\`\`\`

## Using Session Token

\`\`\`javascript
const subscription = await query.subscribe(sessionToken);
\`\`\`

## Advanced: LiveQueryClient

\`\`\`javascript
const client = new Parse.LiveQueryClient({
  applicationId: 'APP_ID',
  serverURL: 'ws://localhost:1337',
  javascriptKey: 'JS_KEY'
});

client.open();

const subscription = client.subscribe(query, sessionToken);
\`\`\`

## Security

LiveQuery respects ACLs and CLPs. Users can only receive updates for objects they have read access to.

\`\`\`javascript
// Server-side validation
Parse.Cloud.beforeConnect((request) => {
  if (!request.user) {
    throw new Parse.Error(403, 'Authentication required');
  }
});

Parse.Cloud.beforeSubscribe('Message', (request) => {
  const query = request.query;
  // Modify query or throw error
});
\`\`\`
`;

const DOCS_SCHEMA = `# Schema Management

## Getting Schema

\`\`\`javascript
const schema = new Parse.Schema('GameScore');
const result = await schema.get();
console.log(result);
/*
{
  className: 'GameScore',
  fields: {
    objectId: { type: 'String' },
    createdAt: { type: 'Date' },
    updatedAt: { type: 'Date' },
    ACL: { type: 'ACL' },
    score: { type: 'Number' },
    playerName: { type: 'String' }
  },
  classLevelPermissions: { ... },
  indexes: { ... }
}
*/
\`\`\`

## Getting All Schemas

\`\`\`javascript
const schemas = await Parse.Schema.all();
schemas.forEach(schema => {
  console.log(schema.className);
});
\`\`\`

## Creating a Class

\`\`\`javascript
const schema = new Parse.Schema('Product');

schema
  .addString('name')
  .addNumber('price')
  .addBoolean('inStock')
  .addDate('releaseDate')
  .addArray('tags')
  .addObject('metadata')
  .addFile('image')
  .addGeoPoint('location')
  .addPointer('category', 'Category')
  .addRelation('reviews', 'Review');

await schema.save();
\`\`\`

## Adding Fields

\`\`\`javascript
const schema = new Parse.Schema('Product');
schema.addString('description');
await schema.update();
\`\`\`

## Deleting Fields

\`\`\`javascript
const schema = new Parse.Schema('Product');
schema.deleteField('oldField');
await schema.update();
\`\`\`

## Deleting a Class

\`\`\`javascript
const schema = new Parse.Schema('OldClass');
await schema.delete();
\`\`\`

Note: Class must be empty before deletion.

## Field Types

| Type | Method |
|------|--------|
| String | addString(name) |
| Number | addNumber(name) |
| Boolean | addBoolean(name) |
| Date | addDate(name) |
| File | addFile(name) |
| GeoPoint | addGeoPoint(name) |
| Polygon | addPolygon(name) |
| Array | addArray(name) |
| Object | addObject(name) |
| Pointer | addPointer(name, targetClass) |
| Relation | addRelation(name, targetClass) |

## Indexes

\`\`\`javascript
const schema = new Parse.Schema('GameScore');

// Add index
schema.addIndex('score_index', { score: 1 });

// Compound index
schema.addIndex('player_score', { playerName: 1, score: -1 });

// Unique index
schema.addIndex('email_unique', { email: 1 }, { unique: true });

await schema.update();
\`\`\`

## Class-Level Permissions

\`\`\`javascript
const schema = new Parse.Schema('SecretData');

schema.setCLP({
  find: { requiresAuthentication: true },
  get: { requiresAuthentication: true },
  create: { 'role:Admin': true },
  update: { 'role:Admin': true },
  delete: { 'role:Admin': true },
  addField: {}
});

await schema.update();
\`\`\`

## Purging Data

\`\`\`javascript
// Delete all objects in a class (requires masterKey)
const schema = new Parse.Schema('TempData');
await schema.purge();
\`\`\`
`;

const DOCS_SECURITY = `# Security Best Practices

## 1. Use Class-Level Permissions (CLPs)

Set default permissions for each class:

\`\`\`javascript
const schema = new Parse.Schema('PrivateData');
schema.setCLP({
  find: { requiresAuthentication: true },
  get: { requiresAuthentication: true },
  create: { requiresAuthentication: true },
  update: { 'role:Owner': true },
  delete: { 'role:Admin': true },
  addField: {}
});
\`\`\`

## 2. Use ACLs on Objects

\`\`\`javascript
Parse.Cloud.beforeSave('Post', async (request) => {
  if (!request.object.existed()) {
    const acl = new Parse.ACL(request.user);
    acl.setPublicReadAccess(true);
    request.object.setACL(acl);
  }
});
\`\`\`

## 3. Never Trust Client Data

Validate all input in Cloud Code:

\`\`\`javascript
Parse.Cloud.beforeSave('Order', async (request) => {
  const order = request.object;
  
  // Validate price (don't trust client)
  const product = await new Parse.Query('Product')
    .get(order.get('productId'), { useMasterKey: true });
  
  order.set('price', product.get('price'));
});
\`\`\`

## 4. Protect the Master Key

- Never expose in client code
- Use environment variables
- Only use in server-side Cloud Code

\`\`\`javascript
// NEVER do this in client code
Parse.initialize('APP_ID', 'JS_KEY', 'MASTER_KEY');
\`\`\`

## 5. Use Role-Based Access

\`\`\`javascript
// Create roles
const adminRole = new Parse.Role('Admin', new Parse.ACL());
const modRole = new Parse.Role('Moderator', new Parse.ACL());

// Hierarchy: Admin includes Moderator
adminRole.getRoles().add(modRole);
\`\`\`

## 6. Validate User Input

\`\`\`javascript
Parse.Cloud.define('submitForm', async (request) => {
  const { email, name } = request.params;
  
  // Validate email format
  if (!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email)) {
    throw new Parse.Error(400, 'Invalid email format');
  }
  
  // Sanitize input
  const sanitizedName = name.trim().substring(0, 100);
  
  // ...
});
\`\`\`

## 7. Rate Limiting

Configure in Parse Server:

\`\`\`javascript
const api = new ParseServer({
  rateLimit: {
    requestPath: '*',
    requestTimeWindow: 60000, // 1 minute
    requestCount: 100,
    errorResponseMessage: 'Too many requests'
  }
});
\`\`\`

## 8. Disable Unused Features

\`\`\`javascript
const api = new ParseServer({
  allowClientClassCreation: false,
  enableAnonymousUsers: false,
});
\`\`\`

## 9. Secure Password Policies

\`\`\`javascript
const api = new ParseServer({
  passwordPolicy: {
    validatorPattern: /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9]).{8,}$/,
    validationError: 'Password must contain uppercase, lowercase, and number',
    maxPasswordAge: 90, // days
    maxPasswordHistory: 5
  }
});
\`\`\`

## 10. HTTPS Only

Always use HTTPS in production:
- Configure SSL certificates
- Redirect HTTP to HTTPS
- Set secure cookies

## Security Checklist

- [ ] Master Key protected
- [ ] CLPs configured for all classes
- [ ] ACLs set on sensitive objects
- [ ] Input validation in Cloud Code
- [ ] Rate limiting enabled
- [ ] HTTPS configured
- [ ] Client class creation disabled
- [ ] Password policies enforced
`;

const DOCS_RELATIONS = `# Relations

## Pointers (One-to-One / One-to-Many)

### Creating a Pointer
\`\`\`javascript
const author = await new Parse.Query('Author').get('authorId');

const post = new Parse.Object('Post');
post.set('title', 'Hello World');
post.set('author', author);  // Pointer to Author
await post.save();
\`\`\`

### Creating Pointer without Fetching
\`\`\`javascript
const author = Parse.Object.extend('Author').createWithoutData('authorId');
post.set('author', author);
\`\`\`

### Querying with Pointers
\`\`\`javascript
// Get posts by author
const author = Parse.Object.extend('Author').createWithoutData('authorId');
const query = new Parse.Query('Post');
query.equalTo('author', author);
const posts = await query.find();

// Include author data
query.include('author');
const postsWithAuthor = await query.find();
console.log(postsWithAuthor[0].get('author').get('name'));
\`\`\`

## Relations (Many-to-Many)

### Setting up a Relation
\`\`\`javascript
const post = new Parse.Object('Post');
post.set('title', 'Great Article');
await post.save();

// Add tags to relation
const tag1 = await new Parse.Query('Tag').get('tag1Id');
const tag2 = await new Parse.Query('Tag').get('tag2Id');

const relation = post.relation('tags');
relation.add(tag1);
relation.add(tag2);
await post.save();
\`\`\`

### Querying a Relation
\`\`\`javascript
const post = await new Parse.Query('Post').get('postId');
const relation = post.relation('tags');
const tags = await relation.query().find();
\`\`\`

### Removing from Relation
\`\`\`javascript
const relation = post.relation('tags');
relation.remove(tag1);
await post.save();
\`\`\`

## Arrays (Simple Many-to-Many)

For small sets (< 100 items):

\`\`\`javascript
// Add to array
post.add('tagIds', 'tag1');
post.addUnique('tagIds', 'tag2');
await post.save();

// Remove from array
post.remove('tagIds', 'tag1');
await post.save();

// Query array
const query = new Parse.Query('Post');
query.containsAll('tagIds', ['tag1', 'tag2']);
\`\`\`

## Join Tables (Advanced Many-to-Many)

For complex relationships with metadata:

\`\`\`javascript
// Create join object
const follow = new Parse.Object('Follow');
follow.set('follower', currentUser);
follow.set('following', otherUser);
follow.set('followedAt', new Date());
await follow.save();

// Query followers
const query = new Parse.Query('Follow');
query.equalTo('following', otherUser);
query.include('follower');
const followers = await query.find();
\`\`\`

## Choosing the Right Approach

| Scenario | Approach |
|----------|----------|
| One author per post | Pointer |
| User's profile | Pointer |
| Tags on a post | Relation or Array |
| Following/Followers | Join Table or Relation |
| Order items | Array of Pointers |
| Comments on post | Query with pointer |

## Performance Tips

1. **Use pointers** for one-to-one relationships
2. **Use relations** for many-to-many with many items
3. **Use arrays** only for small, fixed sets
4. **Use join tables** when you need metadata
5. **Include pointers** to avoid multiple queries
`;

const DOCS_GEOPOINTS = `# GeoPoints

## Creating a GeoPoint

\`\`\`javascript
const point = new Parse.GeoPoint(40.0, -30.0);

const place = new Parse.Object('Place');
place.set('name', 'Coffee Shop');
place.set('location', point);
await place.save();
\`\`\`

## Querying Near a Point

\`\`\`javascript
const userLocation = new Parse.GeoPoint(40.0, -30.0);

const query = new Parse.Query('Place');
query.near('location', userLocation);
const nearbyPlaces = await query.find();
\`\`\`

Results are sorted by distance (nearest first).

## Limiting Distance

### Within Kilometers
\`\`\`javascript
query.withinKilometers('location', userLocation, 10);
\`\`\`

### Within Miles
\`\`\`javascript
query.withinMiles('location', userLocation, 5);
\`\`\`

### Within Radians
\`\`\`javascript
query.withinRadians('location', userLocation, 0.001);
\`\`\`

## Within a Bounding Box

\`\`\`javascript
const southwest = new Parse.GeoPoint(37.7, -122.5);
const northeast = new Parse.GeoPoint(37.8, -122.4);

const query = new Parse.Query('Place');
query.withinGeoBox('location', southwest, northeast);
const places = await query.find();
\`\`\`

## Within a Polygon

\`\`\`javascript
const points = [
  new Parse.GeoPoint(37.7, -122.5),
  new Parse.GeoPoint(37.8, -122.5),
  new Parse.GeoPoint(37.8, -122.4),
  new Parse.GeoPoint(37.7, -122.4)
];

const query = new Parse.Query('Place');
query.withinPolygon('location', points);
const places = await query.find();
\`\`\`

## Polygons

### Creating a Polygon
\`\`\`javascript
const polygon = new Parse.Polygon([
  [0, 0],
  [0, 1],
  [1, 1],
  [1, 0]
]);

const zone = new Parse.Object('Zone');
zone.set('name', 'Downtown');
zone.set('area', polygon);
await zone.save();
\`\`\`

### Query Points in Polygon
\`\`\`javascript
const query = new Parse.Query('Zone');
const point = new Parse.GeoPoint(0.5, 0.5);
query.polygonContains('area', point);
\`\`\`

## Caveats

1. **One GeoPoint per object** - Only one GeoPoint field can be indexed
2. **Distance limit** - Results limited to 100 miles by default
3. **Latitude**: -90 to 90
4. **Longitude**: -180 to 180
5. **Ordering** - Near queries return sorted results

## Example: Store Locator

\`\`\`javascript
async function findNearbyStores(latitude, longitude, maxDistance = 10) {
  const userLocation = new Parse.GeoPoint(latitude, longitude);
  
  const query = new Parse.Query('Store');
  query.near('location', userLocation);
  query.withinKilometers('location', userLocation, maxDistance);
  query.limit(20);
  
  const stores = await query.find();
  
  return stores.map(store => ({
    id: store.id,
    name: store.get('name'),
    address: store.get('address'),
    location: store.get('location')
  }));
}
\`\`\`
`;

const DOCS_CONFIG = `# Parse Config

Parse Config allows you to configure your app remotely without redeploying.

## Fetching Config

\`\`\`javascript
const config = await Parse.Config.get();

const welcomeMessage = config.get('welcomeMessage');
const maintenanceMode = config.get('maintenanceMode');
const featureFlags = config.get('featureFlags');
\`\`\`

## Current Config (Cached)

\`\`\`javascript
// Get cached config (no network request)
const config = Parse.Config.current();
const message = config.get('welcomeMessage');
\`\`\`

## Setting Config (Server-side)

Requires Master Key:

\`\`\`javascript
// Using Parse.Config.save (requires masterKey)
await Parse.Config.save({
  welcomeMessage: 'Hello!',
  maintenanceMode: false,
  featureFlags: {
    newUI: true,
    betaFeatures: false
  }
});
\`\`\`

## Use Cases

### Feature Flags
\`\`\`javascript
const config = await Parse.Config.get();
const features = config.get('featureFlags') || {};

if (features.newCheckout) {
  showNewCheckout();
} else {
  showOldCheckout();
}
\`\`\`

### Maintenance Mode
\`\`\`javascript
const config = await Parse.Config.get();

if (config.get('maintenanceMode')) {
  showMaintenanceMessage(config.get('maintenanceMessage'));
  return;
}
\`\`\`

### Dynamic Content
\`\`\`javascript
const config = await Parse.Config.get();

const bannerImage = config.get('bannerImage');
const promoText = config.get('promoText');
const appVersion = config.get('minAppVersion');
\`\`\`

### A/B Testing
\`\`\`javascript
const config = await Parse.Config.get();
const experiments = config.get('experiments') || {};

if (experiments.newOnboarding) {
  showNewOnboarding();
}
\`\`\`

## Internal Config

For sensitive values, use internal config (not exposed to clients):

\`\`\`javascript
// Server-side only
const internalConfig = config.get('internal');
\`\`\`

## Best Practices

1. **Cache config** - Don't fetch on every page load
2. **Provide defaults** - Handle missing config values
3. **Version control** - Document config changes
4. **Use for dynamic values** - Not static configuration

\`\`\`javascript
// With defaults
const config = Parse.Config.current();
const timeout = config.get('timeout') || 30000;
const maxRetries = config.get('maxRetries') || 3;
\`\`\`

## Cloud Code with Config

\`\`\`javascript
Parse.Cloud.define('getAppConfig', async (request) => {
  const config = await Parse.Config.get({ useMasterKey: true });
  
  return {
    welcomeMessage: config.get('welcomeMessage'),
    maintenanceMode: config.get('maintenanceMode'),
    // Don't expose internal config
  };
});
\`\`\`
`;
