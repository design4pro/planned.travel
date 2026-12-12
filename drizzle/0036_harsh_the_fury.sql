PRAGMA foreign_keys=OFF;--> statement-breakpoint
CREATE TABLE `__new_storage_objects` (
	`id` text PRIMARY KEY NOT NULL,
	`organization_id` text NOT NULL,
	`trip_id` text,
	`journey_id` text,
	`storage_key` text NOT NULL,
	`file_id` text,
	`size_bytes` integer NOT NULL,
	`kind` text DEFAULT 'document' NOT NULL,
	`state` text NOT NULL,
	`needs_fence` integer DEFAULT true NOT NULL,
	`expires_at` integer NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	FOREIGN KEY (`organization_id`) REFERENCES `organization`(`id`) ON UPDATE no action ON DELETE cascade,
	CONSTRAINT "storage_objects_state_chk" CHECK(("state" IS NULL OR "state" IN ('reserved', 'writing', 'retained', 'garbage', 'deleted'))),
	CONSTRAINT "storage_objects_kind_chk" CHECK(("kind" IS NULL OR "kind" IN ('document', 'image', 'ticket', 'receipt', 'map', 'other'))),
	CONSTRAINT "storage_objects_size_chk" CHECK(("size_bytes" IS NULL OR "size_bytes" >= 0)),
	CONSTRAINT "storage_objects_owner_chk" CHECK(("trip_id" IS NULL) <> ("journey_id" IS NULL))
);
--> statement-breakpoint
INSERT INTO `__new_storage_objects`("id", "organization_id", "trip_id", "journey_id", "storage_key", "file_id", "size_bytes", "kind", "state", "needs_fence", "expires_at", "created_at", "updated_at") SELECT "id", "organization_id", "trip_id", "journey_id", "storage_key", "file_id", "size_bytes", "kind", "state", "needs_fence", "expires_at", "created_at", "updated_at" FROM `storage_objects`;--> statement-breakpoint
DROP TABLE `storage_objects`;--> statement-breakpoint
ALTER TABLE `__new_storage_objects` RENAME TO `storage_objects`;--> statement-breakpoint
PRAGMA foreign_keys=ON;--> statement-breakpoint
CREATE UNIQUE INDEX `storage_objects_key_unq` ON `storage_objects` (`storage_key`);--> statement-breakpoint
CREATE INDEX `storage_objects_org_trip_idx` ON `storage_objects` (`organization_id`,`trip_id`);--> statement-breakpoint
CREATE INDEX `storage_objects_org_state_expiry_idx` ON `storage_objects` (`organization_id`,`state`,`expires_at`);