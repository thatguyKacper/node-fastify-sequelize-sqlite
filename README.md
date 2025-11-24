## RESTful Product API

This project establishes a robust backend service designed to manage product inventory data. Built on the **Fastify** framework, the application exposes a RESTful API that interfaces with a SQL database to perform essential CRUD (Create, Read, Update, Delete) operations.

### Key Technical Implementations

* **ORM-Based Database Management**
    The application utilizes **Sequelize**, a promise-based Node.js ORM, to abstract raw SQL queries and manage database interactions.
    * **Configuration:** The system is currently configured to use **SQLite** as the underlying storage engine (`./db/db.sqlite`), ensuring a self-contained and lightweight database environment.
    * **Model Definition:** Data structure is enforced through a strict Schema definition in the `Product` model. It includes typed fields for `name` (String, Unique), `description` (String), and `price` (Integer, defaulting to 0).
    * **Synchronization:** The application employs `Product.sync()` to automatically generate or update the database tables to match the defined model structure upon initialization.

* **RESTful API Architecture**
    The server is structured using **Fastify**, utilizing modular routing to keep the codebase organized. All product-related endpoints are prefixed with `/api` to maintain a clean namespace. The API implements standard HTTP methods to manipulate resources:
    * **Retrieval:** A `GET /:id` endpoint fetches individual product records using the Sequelize `findByPk` method.
    * **Creation:** A `POST /` endpoint accepts JSON payloads (parsed via `@fastify/formbody`) to generate new records using `Product.create`.
    * **Modification:** A `PUT /:id` endpoint updates existing records. It utilizes the `returning: true` option to send the updated data back to the client immediately.
    * **Removal:** A `DELETE /:id` endpoint removes records via `Product.destroy`.

* **Error Handling and Response Management**
    The application implements robust error handling strategies to ensure stability:
    * **Route Level:** Each API route is wrapped in `try/catch` blocks. If a database operation fails (e.g., a constraint violation), the error is logged, and a descriptive response is sent to the client.
    * **Global Handling:** A custom `setNotFoundHandler` is configured in the main entry file. This ensures that requests to undefined routes return a standardized 404 JSON response rather than the default HTML error page.

---

### Application Workflow

1.  **Initialization:**
    The `index.js` file initializes the Fastify instance and registers the form body parser.
2.  **Database Connection:**
    Simultaneously, `config.js` attempts to authenticate with the SQLite database, logging a success message or an error if the connection fails.
3.  **Route Registration:**
    The product routes are registered, and the server begins listening on port 3000.