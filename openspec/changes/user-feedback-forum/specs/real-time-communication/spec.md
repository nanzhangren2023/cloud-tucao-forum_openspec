## ADDED Requirements

### Requirement: Real-time comment notification
The system SHALL notify all connected clients when a new comment is added to a post.

#### Scenario: New comment triggers notification
- **WHEN** a user creates a new comment on a post
- **THEN** all connected clients subscribed to that post receive a real-time event with the new comment data

#### Scenario: New reply triggers notification
- **WHEN** a user creates a reply to an existing comment
- **THEN** all connected clients receive a real-time event with the reply data

### Requirement: Real-time like notification
The system SHALL notify all connected clients when a post or comment receives a new like.

#### Scenario: New post like triggers notification
- **WHEN** a user likes a post
- **THEN** all connected clients subscribed to that post receive a real-time event with updated like count

#### Scenario: New comment like triggers notification
- **WHEN** a user likes a comment
- **THEN** all connected clients receive a real-time event with updated comment like count

### Requirement: WebSocket connection management
The system SHALL manage WebSocket connections, including connection, disconnection, and heartbeat.

#### Scenario: Client connects successfully
- **WHEN** a client establishes a WebSocket connection
- **THEN** system accepts the connection and assigns a unique connection id

#### Scenario: Client disconnects gracefully
- **WHEN** a client closes the WebSocket connection
- **THEN** system removes the client from active connections

#### Scenario: Client connection timeout
- **WHEN** a client is idle for more than 30 seconds without heartbeat
- **THEN** system closes the connection

### Requirement: Join/Leave post room
The system SHALL allow clients to join a specific post's room to receive notifications only for that post.

#### Scenario: Join post room
- **WHEN** a client sends a join room request for a specific post
- **THEN** system adds the client to the post's room

#### Scenario: Leave post room
- **WHEN** a client sends a leave room request for a specific post
- **THEN** system removes the client from the post's room

### Requirement: Connection authentication (simplified)
For this implementation, the system SHALL use a simple author name passed during connection for identification.

#### Scenario: Connect with author name
- **WHEN** a client connects with an author name
- **THEN** system associates the author name with the connection

#### Scenario: Connect without author name
- **WHEN** a client connects without an author name
- **THEN** system assigns "Anonymous" as the default author name