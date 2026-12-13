# Lab 03 — Express.js Architecture

## Student Information
* **Full Name:** Hsu Thant Sin
* **Student ID:**  b-681103003 **

## Installation & Run Commands

```bash
npm install
npm run dev
Server runs on http://localhost:3000.
```
API Endpoints Summary
Method	Endpoint	                  Description	                              Header / Body
GET	       /	             Static landing page (public/index.html)	                 None
GET	  /static/*	             Static files (index.html, styles.css)	                     None
GET	/api/v1/system/health	  Health check	                                             None
GET	/api/v1/system/error-test	Simulated 500 error	                                     None
GET	/api/v1/items	             List all items                                      	 None
GET	/api/v1/items/:id	            Get single item by ID	                             None
POST	/api/v1/items	             Create new item	                          Header: x-student-id,body:{"name":string,           "price": number }
DELETE	/api/v1/items/:id	          Delete item by ID	                                        Header: x-student-id

  ## Verification Screenshots
* **TC-01 ('GET /'):** [View Screenshot](./screenrecords/sc1.png)
![TC-01](./screenrecords/sc1.png)

* **TC-02 ('GET /api/v1/system/health'):** [View Screenshot] (./screenrecords/sc2.png)
![TC-02](./screenrecords/sc2.png)

* **TC-03 ('GET /api/v1/items'):** [View Screenshot](./screenrecords/sc3.png)
![TC-03](./screenrecords/sc3.png)

* **TC-04 ('POST /api/v1/items without header -> 401'):** [View Screenshot](./screenrecords/sc4.png)
![TC-04](./screenrecords/sc4.png)

* **TC-05 ('POST /api/v1/items invalid body -> 400'):** [View Screenshot](./screenrecords/sc5.png)
![TC-05](./screenrecords/sc5.png)

* **TC-06 ('POST /api/v1/items valid body -> 201'):** [View Screenshot](./screenrecords/sc6.png)
![TC-06](./screenrecords/sc6.png)

* **TC-07 ('GET /api/v1/system/error-test -> 500'):** [View Screenshot](./screenrecords/sc7.png)
 ![TC-07](./screenrecords/sc7.png)
