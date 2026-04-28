## ADDED Requirements

### Requirement: Create post
The system SHALL allow users to create a new post with title, content, and author name. The content MUST support rich text formatting.

#### Scenario: Create post successfully
- **WHEN** user submits a new post with title, content, and author name
- **THEN** system creates the post and returns the created post data with generated id and timestamps

#### Scenario: Create post with empty title
- **WHEN** user submits a new post with empty title
- **THEN** system returns validation error indicating title is required

#### Scenario: Create post with empty content
- **WHEN** user submits a new post with empty content
- **THEN** system returns validation error indicating content is required

#### Scenario: Create post with empty author name
- **WHEN** user submits a new post with empty author name
- **THEN** system returns validation error indicating author name is required

### Requirement: List posts with pagination
The system SHALL return a paginated list of posts ordered by creation time (newest first). Each page SHALL contain 10 posts.

#### Scenario: Get first page of posts
- **WHEN** user requests posts without page parameters
- **THEN** system returns the first 10 posts with total count and page info

#### Scenario: Get second page of posts
- **WHEN** user requests posts with page=2
- **THEN** system returns posts 11-20 with correct pagination info

#### Scenario: Get posts when no posts exist
- **WHEN** user requests posts when database is empty
- **THEN** system returns empty array with total count 0

### Requirement: Get single post
The system SHALL return a single post by its id, including like count and comment count.

#### Scenario: Get existing post
- **WHEN** user requests a post by id that exists
- **THEN** system returns the post data with all fields

#### Scenario: Get non-existent post
- **WHEN** user requests a post by id that does not exist
- **THEN** system returns 404 error indicating post not found

### Requirement: Update post
The system SHALL allow users to update the title and content of an existing post. The author name and creation time SHALL NOT be modifiable.

#### Scenario: Update post successfully
- **WHEN** user updates an existing post with new title and content
- **THEN** system updates the post and returns the updated data with updatedAt timestamp

#### Scenario: Update non-existent post
- **WHEN** user attempts to update a post that does not exist
- **THEN** system returns 404 error indicating post not found

### Requirement: Delete post
The system SHALL allow users to delete an existing post. Deleting a post SHALL also delete all associated comments and likes.

#### Scenario: Delete post successfully
- **WHEN** user deletes an existing post
- **THEN** system deletes the post and returns success confirmation

#### Scenario: Delete non-existent post
- **WHEN** user attempts to delete a post that does not exist
- **THEN** system returns 404 error indicating post not found