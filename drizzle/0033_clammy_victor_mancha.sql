PRAGMA foreign_keys=OFF;--> statement-breakpoint
CREATE TABLE `__new_transports` (
	`id` text PRIMARY KEY NOT NULL,
	`organization_id` text NOT NULL,
	`trip_id` text NOT NULL,
	`day_id` text,
	`arrival_day_id` text,
	`mode` text DEFAULT 'flight' NOT NULL,
	`status` text DEFAULT 'pending' NOT NULL,
	`title` text NOT NULL,
	`carrier` text,
	`service_number` text,
	`booking_code` text,
	`seat` text,
	`departure_name` text,
	`departure_code` text(8),
	`departure_lat` real,
	`departure_lng` real,
	`departure_date` text,
	`departure_time` text,
	`departure_timezone` text,
	`arrival_name` text,
	`arrival_code` text(8),
	`arrival_lat` real,
	`arrival_lng` real,
	`arrival_date` text,
	`arrival_time` text,
	`arrival_timezone` text,
	`distance_metres` integer,
	`price_minor` integer,
	`currency` text(3),
	`notes` text,
	`sort_order` real DEFAULT 0 NOT NULL,
	`source_provider` text,
	`retrieved_at` integer,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	FOREIGN KEY (`organization_id`) REFERENCES `organization`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`trip_id`) REFERENCES `trips`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`day_id`) REFERENCES `days`(`id`) ON UPDATE no action ON DELETE set null,
	FOREIGN KEY (`arrival_day_id`) REFERENCES `days`(`id`) ON UPDATE no action ON DELETE set null,
	CONSTRAINT "transports_source_chk" CHECK(("source_provider" IS NULL OR "source_provider" IN ('here'))),
	CONSTRAINT "transports_mode_chk" CHECK(("mode" IS NULL OR "mode" IN ('walk', 'bike', 'car', 'taxi', 'transit', 'bus', 'train', 'tram', 'metro', 'ferry', 'flight', 'other'))),
	CONSTRAINT "transports_status_chk" CHECK(("status" IS NULL OR "status" IN ('idea', 'pending', 'confirmed', 'cancelled', 'completed'))),
	CONSTRAINT "transports_price_chk" CHECK(("price_minor" IS NULL OR "price_minor" >= 0)),
	CONSTRAINT "transports_distance_chk" CHECK(("distance_metres" IS NULL OR "distance_metres" >= 0))
);
--> statement-breakpoint
INSERT INTO `__new_transports`("id", "organization_id", "trip_id", "day_id", "arrival_day_id", "mode", "status", "title", "carrier", "service_number", "booking_code", "seat", "departure_name", "departure_code", "departure_lat", "departure_lng", "departure_date", "departure_time", "departure_timezone", "arrival_name", "arrival_code", "arrival_lat", "arrival_lng", "arrival_date", "arrival_time", "arrival_timezone", "distance_metres", "price_minor", "currency", "notes", "sort_order", "source_provider", "retrieved_at", "created_at", "updated_at") SELECT "id", "organization_id", "trip_id", "day_id", "arrival_day_id", "mode", "status", "title", "carrier", "service_number", "booking_code", "seat", "departure_name", "departure_code", "departure_lat", "departure_lng", "departure_date", "departure_time", "departure_timezone", "arrival_name", "arrival_code", "arrival_lat", "arrival_lng", "arrival_date", "arrival_time", "arrival_timezone", "distance_metres", "price_minor", "currency", "notes", "sort_order", "source_provider", "retrieved_at", "created_at", "updated_at" FROM `transports`;--> statement-breakpoint
DROP TABLE `transports`;--> statement-breakpoint
ALTER TABLE `__new_transports` RENAME TO `transports`;--> statement-breakpoint
PRAGMA foreign_keys=ON;--> statement-breakpoint
CREATE INDEX `transports_org_trip_idx` ON `transports` (`organization_id`,`trip_id`);--> statement-breakpoint
CREATE INDEX `transports_trip_departure_idx` ON `transports` (`trip_id`,`departure_date`);--> statement-breakpoint
CREATE INDEX `transports_org_status_idx` ON `transports` (`organization_id`,`status`);--> statement-breakpoint
CREATE INDEX `transports_org_mode_idx` ON `transports` (`organization_id`,`mode`);--> statement-breakpoint
CREATE INDEX `transports_day_idx` ON `transports` (`day_id`);--> statement-breakpoint
CREATE INDEX `transports_arrival_day_idx` ON `transports` (`arrival_day_id`);--> statement-breakpoint
CREATE INDEX `transports_org_arrival_day_idx` ON `transports` (`organization_id`,`arrival_day_id`);--> statement-breakpoint
CREATE INDEX `transports_org_trip_day_idx` ON `transports` (`organization_id`,`trip_id`,`day_id`);