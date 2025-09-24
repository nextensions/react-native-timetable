# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is `@nextensions/react-native-timetable`, a React Native component library for displaying timetable/schedule views. The package supports both individual events and event groups, with configurable themes, layouts, and localization.

## Development Commands

### Primary Commands
- `yarn test` - Run Jest tests
- `yarn typescript` - Type checking without emitting files
- `yarn lint` - Run ESLint with auto-fix on JS/TS/TSX files
- `yarn prepare` - Build TypeScript (runs `tsc --build`)
- `yarn release` - Create a release using release-it

### Example App Commands
- `yarn bootstrap` - Set up development environment (installs dependencies for example, root, and iOS pods)
- `yarn example <command>` - Run commands in the example directory
- `yarn pods` - Install iOS CocoaPods dependencies for the example

### Example App Development
- `yarn example start` - Start Expo development server
- `yarn example android` - Run on Android
- `yarn example ios` - Run on iOS
- `yarn example web` - Run on web

## Architecture

### Core Components Structure
- `src/components/TimeTable.tsx` - Main component with context providers (ThemeContext, ConfigsContext, LocaleContext)
- `src/components/EventCard.tsx` - Individual event display cards
- `src/components/TimeTableGrid.tsx` - Background grid layout
- `src/components/TimeTableTicks.tsx` - Time indicator marks on the left
- `src/components/TimeIndicator.tsx` - Current time indicator line
- `src/components/WeekdayText.tsx` - Header weekday labels

### Data Flow
The component accepts either:
1. `events` array - Direct event objects with positioning data
2. `eventGroups` array - Grouped events that get parsed into individual events via `getEventsFromGroup`

Event groups are transformed into individual events during rendering, with shared properties like `courseId`, `title`, and `color` distributed to each event.

### Key Utilities
- `src/utils/getEventsFromGroup.ts` - Transforms EventGroup[] into Event[]
- `src/utils/getConfigs.ts` - Merges user configs with defaults
- `src/utils/constants.ts` - Default colors, themes, and localized weekday names
- `src/utils/getCellWidth.ts` - Calculates grid cell dimensions

### Build System
- Uses `react-native-builder-bob` for building
- TypeScript compilation to `lib/` directory
- Supports both module and TypeScript targets
- Source in `src/`, built output in `lib/`

### Testing
- Jest with React Native preset
- Ignores example and lib directories
- Test files in `src/__tests__/`

## Type System

Key interfaces in `src/types/index.ts`:
- `Event` - Individual timetable event with time, day, location
- `EventGroup` - Collection of related events grouped by course
- `Configs` - Timetable display configuration (hours, dimensions, etc.)
- `Events` - Arrays of event properties for a section

## Development Workflow

1. Make changes in `src/`
2. Run `yarn typescript` to check types
3. Run `yarn lint` to check code style
4. Run `yarn test` to verify functionality
5. Test with example app using `yarn bootstrap` then `yarn example start`
6. Build with `yarn prepare` before committing

The example app uses Expo and includes comprehensive sample data demonstrating both `events` and `eventGroups` usage patterns.