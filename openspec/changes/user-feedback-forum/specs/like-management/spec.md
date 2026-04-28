## ADDED Requirements

### Requirement: Like a post
The system SHALL allow users to like a post. A user CANNOT like the same post multiple times.

#### Scenario: Like a post successfully
- **WHEN** user likes a post
- **THEN** system creates a like record and increments the post's like count

#### Scenario: Like the same post twice
- **WHEN** user attempts to like a post they have already liked
- **THEN** system returns validation error indicating already liked

#### Scenario: Like a non-existent post
- **WHEN** user attempts to like a post that does not exist
- **THEN** system returns 404 error indicating post not found

### Requirement: Unlike a post
The system SHALL allow users to unlike a post they previously liked.

#### Scenario: Unlike a post successfully
- **WHEN** user unlikes a post they have previously liked
- **THEN** system removes the like record and decrements the post's like count

#### Scenario: Unlike a post not liked
- **WHEN** user attempts to unlike a post they have not liked
- **THEN** system returns validation error indicating not liked yet

### Requirement: Like a comment
The system SHALL allow users to like a comment. A user CANNOT like the same comment multiple times.

#### Scenario: Like a comment successfully
- **WHEN** user likes a comment
- **THEN** system creates a like record and increments the comment's like count

#### Scenario: Like the same comment twice
- **WHEN** user attempts to like a comment they have already liked
- **THEN** system returns validation error indicating already liked

#### Scenario: Like a non-existent comment
- **WHEN** user attempts to like a comment that does not comment
- **THEN** system returns 404 error indicating comment not found

### Requirement: Unlike a comment
The system SHALL allow users to unlike a comment they previously liked.

#### Scenario: Unlike a comment successfully
- **WHEN** user unlikes a comment they have previously liked
- **THEN** system removes the like record and decrements the comment's like count

#### Scenario: Unlike a comment not liked
- **WHEN** user attempts to unlike a comment they have not liked
- **THEN** system returns validation error indicating not liked yet

### Requirement: Get like status for post
The system SHALL return whether the current user has liked a specific post.

#### Scenario: Get like status when liked
- **WHEN** user requests like status for a post they have liked
- **THEN** system returns liked: true

#### Scenario: Get like status when not liked
- **WHEN** user requests like status for a post they have not liked
- **THEN** system returns liked: false

### Requirement: Get like status for comment
The system SHALL return whether the current user has liked a specific comment.

#### Scenario: Get like status when liked
- **WHEN** user requests like status for a comment they have liked
- **THEN** system returns liked: true

#### Scenario: Get like status when not liked
- **WHEN** user requests like status for a comment they have not liked
- **THEN** system returns liked: false