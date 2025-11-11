# API Reference - Mindware Systems Website

**Version**: 1.0.0  
**Last Updated**: November 11, 2025  
**Base URL**: https://www.mindwaresys.com/api

---

## Table of Contents

1. [Overview](#overview)
2. [Authentication](#authentication)
3. [Base URL](#base-url)
4. [API Endpoints](#api-endpoints)
5. [Data Formats](#data-formats)
6. [Error Handling](#error-handling)
7. [Rate Limiting](#rate-limiting)
8. [Examples](#examples)
9. [Changelog](#changelog)

---

## Overview

The Mindware Systems API provides programmatic access to website functionality. Currently, the API supports contact form submissions.

### API Characteristics

- **Protocol**: HTTP/HTTPS
- **Data Format**: JSON
- **Encoding**: UTF-8
- **Authentication**: None (public endpoints)

---

## Authentication

Currently, the API endpoints are public and do not require authentication.

**Future Implementation**: Authentication may be added for admin endpoints and protected resources.

---

## Base URL

### Development
```
http://localhost:5000/api
```

### Production
```
https://www.mindwaresys.com/api
```

All API endpoints are prefixed with `/api`.

---

## API Endpoints

### Contact Form Submission

Submit a contact form inquiry.

#### Endpoint
```
POST /api/contact
```

#### Description
Creates a new contact form submission and stores it in the database. Use this endpoint to programmatically submit contact inquiries.

#### Request Headers
```
Content-Type: application/json
```

#### Request Body

| Field | Type | Required | Validation | Description |
|-------|------|----------|------------|-------------|
| `name` | string | Yes | Min 2 characters | Full name of the person contacting |
| `email` | string | Yes | Valid email format | Email address for response |
| `company` | string | Yes | Min 2 characters | Company or organization name |
| `message` | string | Yes | Min 10 characters | Inquiry or message content |

#### Request Body Schema

```json
{
  "name": "string (min: 2)",
  "email": "string (email format)",
  "company": "string (min: 2)",
  "message": "string (min: 10)"
}
```

#### Example Request

```json
{
  "name": "John Doe",
  "email": "john.doe@example.com",
  "company": "Acme Insurance Brokers",
  "message": "I'm interested in learning more about your insurance software solutions. Could we schedule a demo?"
}
```

#### Success Response

**Status Code**: `201 Created`

**Response Body**:
```json
{
  "message": "Contact form submitted successfully",
  "id": 123
}
```

**Response Fields**:
- `message`: Confirmation message
- `id`: Unique identifier of the created contact submission

#### Error Responses

##### Validation Error

**Status Code**: `400 Bad Request`

**Response Body**:
```json
{
  "message": "Validation error",
  "errors": "Validation error: name: Name must be at least 2 characters"
}
```

**Common Validation Errors**:
- `name: Name must be at least 2 characters`
- `email: Please enter a valid email address`
- `company: Company name must be at least 2 characters`
- `message: Message must be at least 10 characters`

##### Server Error

**Status Code**: `500 Internal Server Error`

**Response Body**:
```json
{
  "message": "Failed to submit contact form. Please try again later."
}
```

---

## Data Formats

### Date and Time

All timestamps use ISO 8601 format:
```
2025-11-11T12:00:00.000Z
```

### Character Encoding

All text data should be UTF-8 encoded.

### JSON Structure

All requests and responses use JSON format with proper content-type headers.

---

## Error Handling

### HTTP Status Codes

| Status Code | Description | When It Occurs |
|-------------|-------------|----------------|
| `200 OK` | Success | Request completed successfully |
| `201 Created` | Resource created | Contact form submitted successfully |
| `400 Bad Request` | Invalid input | Validation failed |
| `404 Not Found` | Endpoint not found | Invalid URL |
| `500 Internal Server Error` | Server error | Unexpected server issue |

### Error Response Format

All errors follow this structure:

```json
{
  "message": "Human-readable error message",
  "errors": "Detailed error information (optional)"
}
```

### Handling Errors in Your Code

**JavaScript/TypeScript Example**:

```typescript
try {
  const response = await fetch('https://www.mindwaresys.com/api/contact', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      name: 'John Doe',
      email: 'john@example.com',
      company: 'Acme Insurance',
      message: 'Interested in your software'
    })
  });

  if (!response.ok) {
    const error = await response.json();
    console.error('Error:', error.message);
    // Handle error appropriately
    return;
  }

  const data = await response.json();
  console.log('Success:', data.message);
  console.log('Submission ID:', data.id);
  
} catch (error) {
  console.error('Network error:', error);
  // Handle network errors
}
```

---

## Rate Limiting

### Current Status

No rate limiting is currently implemented.

### Future Implementation

Rate limiting may be added in the future:
- **Limit**: 100 requests per IP address per hour
- **Headers**: `X-RateLimit-Remaining`, `X-RateLimit-Reset`

---

## Examples

### Example 1: Basic Contact Form Submission

**Request**:
```bash
curl -X POST https://www.mindwaresys.com/api/contact \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Jane Smith",
    "email": "jane.smith@insurancebroker.com",
    "company": "Smith Insurance Agency",
    "message": "We are looking to modernize our insurance brokerage software. Can you provide a demo?"
  }'
```

**Response**:
```json
{
  "message": "Contact form submitted successfully",
  "id": 456
}
```

### Example 2: Validation Error

**Request**:
```bash
curl -X POST https://www.mindwaresys.com/api/contact \
  -H "Content-Type: application/json" \
  -d '{
    "name": "J",
    "email": "invalid-email",
    "company": "ABC",
    "message": "Short"
  }'
```

**Response** (400 Bad Request):
```json
{
  "message": "Validation error",
  "errors": "Validation error: name: Name must be at least 2 characters; email: Please enter a valid email address; message: Message must be at least 10 characters"
}
```

### Example 3: JavaScript Fetch

```javascript
async function submitContact(formData) {
  try {
    const response = await fetch('/api/contact', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: formData.name,
        email: formData.email,
        company: formData.company,
        message: formData.message
      })
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message);
    }

    const result = await response.json();
    console.log('Submitted successfully with ID:', result.id);
    return result;
    
  } catch (error) {
    console.error('Failed to submit:', error.message);
    throw error;
  }
}

// Usage
submitContact({
  name: 'John Doe',
  email: 'john@example.com',
  company: 'Example Corp',
  message: 'I would like more information about your services.'
});
```

### Example 4: Python Requests

```python
import requests
import json

def submit_contact(name, email, company, message):
    url = 'https://www.mindwaresys.com/api/contact'
    
    payload = {
        'name': name,
        'email': email,
        'company': company,
        'message': message
    }
    
    headers = {
        'Content-Type': 'application/json'
    }
    
    try:
        response = requests.post(url, json=payload, headers=headers)
        response.raise_for_status()
        
        data = response.json()
        print(f"Success! Submission ID: {data['id']}")
        return data
        
    except requests.exceptions.HTTPError as err:
        print(f"HTTP Error: {err}")
        print(f"Response: {err.response.json()}")
    except Exception as err:
        print(f"Error: {err}")

# Usage
submit_contact(
    name='John Doe',
    email='john@example.com',
    company='Example Insurance',
    message='Interested in your insurance broker software'
)
```

### Example 5: Node.js with Axios

```javascript
const axios = require('axios');

async function submitContact(contactData) {
  try {
    const response = await axios.post(
      'https://www.mindwaresys.com/api/contact',
      {
        name: contactData.name,
        email: contactData.email,
        company: contactData.company,
        message: contactData.message
      },
      {
        headers: {
          'Content-Type': 'application/json'
        }
      }
    );

    console.log('Success:', response.data.message);
    console.log('ID:', response.data.id);
    return response.data;
    
  } catch (error) {
    if (error.response) {
      console.error('Error:', error.response.data.message);
      console.error('Validation errors:', error.response.data.errors);
    } else {
      console.error('Error:', error.message);
    }
    throw error;
  }
}

// Usage
submitContact({
  name: 'John Doe',
  email: 'john@example.com',
  company: 'Acme Insurance',
  message: 'I would like to schedule a demo of your software.'
});
```

---

## Validation Rules

### Field-Specific Validation

#### Name Field
- **Type**: String
- **Minimum Length**: 2 characters
- **Maximum Length**: No limit (recommended < 100)
- **Allowed Characters**: Any UTF-8 characters
- **Example**: "John Doe", "María García"

#### Email Field
- **Type**: String
- **Format**: Valid email address (RFC 5322)
- **Pattern**: `name@domain.tld`
- **Case Sensitive**: No
- **Example**: "john.doe@example.com"

#### Company Field
- **Type**: String
- **Minimum Length**: 2 characters
- **Maximum Length**: No limit (recommended < 200)
- **Allowed Characters**: Any UTF-8 characters
- **Example**: "Acme Insurance Brokers Ltd."

#### Message Field
- **Type**: String
- **Minimum Length**: 10 characters
- **Maximum Length**: No limit (recommended < 5000)
- **Allowed Characters**: Any UTF-8 characters
- **Example**: "I'm interested in learning more about your insurance software solutions."

---

## Best Practices

### 1. Handle Errors Gracefully

Always handle both validation errors and server errors:

```javascript
try {
  const response = await submitContact(data);
  // Show success message
} catch (error) {
  if (error.response?.status === 400) {
    // Show validation errors to user
  } else {
    // Show generic error message
  }
}
```

### 2. Validate on Client Side

Validate data before sending to reduce unnecessary API calls:

```javascript
function validateForm(data) {
  const errors = [];
  
  if (data.name.length < 2) {
    errors.push('Name must be at least 2 characters');
  }
  
  if (!isValidEmail(data.email)) {
    errors.push('Please enter a valid email');
  }
  
  if (data.message.length < 10) {
    errors.push('Message must be at least 10 characters');
  }
  
  return errors;
}
```

### 3. Use Timeout

Set appropriate timeout for API requests:

```javascript
const response = await fetch('/api/contact', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(data),
  signal: AbortSignal.timeout(10000) // 10 second timeout
});
```

### 4. Log Submission IDs

Store the returned submission ID for tracking:

```javascript
const result = await submitContact(data);
localStorage.setItem('lastSubmissionId', result.id);
```

---

## Testing

### Test Endpoint

Use this sample data for testing:

```json
{
  "name": "Test User",
  "email": "test@example.com",
  "company": "Test Company",
  "message": "This is a test message for API testing purposes."
}
```

### Testing Tools

- **Postman**: Import the endpoint for easy testing
- **cURL**: Use command-line for quick tests
- **Browser DevTools**: Test from browser console

---

## Changelog

### Version 1.0.0 (November 11, 2025)

**Initial Release**:
- `POST /api/contact` endpoint
- Basic validation
- JSON request/response format

**Future Planned Endpoints**:
- `GET /api/testimonials` - Retrieve testimonials
- `GET /api/features` - List product features
- `POST /api/demo-request` - Request product demo

---

## Support

For API-related questions or issues:

**Email**: info@mindwaresys.com  
**Documentation**: https://www.mindwaresys.com/documentation

---

**Document Version**: 1.0.0  
**API Version**: 1.0.0  
**Last Updated**: November 11, 2025  
**Maintained By**: Mindware Systems Development Team
