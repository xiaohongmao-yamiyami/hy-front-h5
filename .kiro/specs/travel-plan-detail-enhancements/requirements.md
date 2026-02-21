# Requirements Document

## Introduction

This feature enhances the travel plan detail page in the Android application with interactive date editing, attraction detail viewing, and image upload capabilities. Users can modify travel dates through a calendar dialog, view detailed attraction information with map backgrounds, and upload images to their travel plans.

## Glossary

- **Travel Plan Detail Page**: The TravelPlanDetailActivity screen showing complete travel plan information
- **Date Range Picker**: A calendar dialog allowing users to select start and end dates
- **Attraction Detail Page**: A new full-screen page showing attraction information with map background
- **Image Upload**: Functionality to select and upload images from device storage
- **Daily Itinerary**: A single day's schedule within a travel plan
- **Activity**: A specific attraction or event within a daily itinerary

## Requirements

### Requirement 1

**User Story:** As a user, I want to modify my travel plan dates through a calendar interface, so that I can adjust my trip schedule easily.

#### Acceptance Criteria

1. WHEN a user clicks on the date text in the travel plan detail page THEN the system SHALL display a calendar dialog
2. WHEN a user selects new start and end dates THEN the system SHALL update the travel plan dates via backend API
3. WHEN the new date range includes additional days THEN the system SHALL create empty daily itineraries for those days
4. WHEN the new date range has fewer days THEN the system SHALL remove the extra daily itineraries
5. WHEN the date update succeeds THEN the system SHALL refresh the travel plan detail display

### Requirement 2

**User Story:** As a user, I want to view detailed attraction information on a dedicated page, so that I can see comprehensive information about each location.

#### Acceptance Criteria

1. WHEN a user clicks on an attraction image in the timeline THEN the system SHALL navigate to the attraction detail page
2. WHEN the attraction detail page loads THEN the system SHALL display a map background centered on the attraction coordinates
3. WHEN the attraction detail page loads THEN the system SHALL display a bottom sheet with attraction information
4. WHEN displaying attraction information THEN the system SHALL show name, ticket prices, opening hours, and tips
5. WHEN the user drags the bottom sheet THEN the system SHALL adjust the sheet height smoothly

### Requirement 3

**User Story:** As a user, I want to upload images to my travel plan, so that I can document my trip with photos.

#### Acceptance Criteria

1. WHEN a user clicks the add image button THEN the system SHALL open the device image picker
2. WHEN a user selects an image THEN the system SHALL upload the image to the backend
3. WHEN the image upload succeeds THEN the system SHALL display the uploaded image in the gallery section
4. WHEN displaying uploaded images THEN the system SHALL load images from the backend API
5. WHEN the gallery is full (10 images) THEN the system SHALL disable the add image button

### Requirement 4

**User Story:** As a user, I want to see different dialogs when clicking attraction names versus images, so that I can access different levels of information.

#### Acceptance Criteria

1. WHEN a user clicks an attraction name THEN the system SHALL display the activity detail dialog
2. WHEN a user clicks an attraction image THEN the system SHALL navigate to the attraction detail page
3. WHEN the activity detail dialog displays THEN the system SHALL show edit, delete, and navigate options
4. WHEN the attraction detail page displays THEN the system SHALL show comprehensive attraction information
5. WHEN the user navigates back from attraction detail page THEN the system SHALL return to the travel plan detail page
