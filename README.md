# CallFlowIQ

CallFlowIQ is a customer call management backend built using Node.js and Express.js.

## Features

* Create customer call records
* Track call status (Connected, Missed, Follow-up)
* View all call logs
* Generate call analytics
* REST API architecture

## Tech Stack

* Node.js
* Express.js
* JavaScript

## API Endpoints

### Get All Calls

GET /calls

### Add New Call

POST /calls

### Get Analytics

GET /analytics

## Sample Request

{
"customer": "Rahul Sharma",
"phone": "9876543210",
"status": "Connected"
}

## Author

Surabhi Munja
