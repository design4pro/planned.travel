CREATE TABLE `packing_categories` (
	`id` text PRIMARY KEY NOT NULL,
	`organization_id` text NOT NULL,
	`trip_id` text NOT NULL,
	`list_id` text NOT NULL,
	`name` text NOT NULL,
	`sort_order` real DEFAULT 0 NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	FOREIGN KEY (`organization_id`) REFERENCES `organization`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`trip_id`) REFERENCES `trips`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`list_id`) REFERENCES `packing_lists`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE INDEX `packing_categories_org_trip_idx` ON `packing_categories` (`organization_id`,`trip_id`);--> statement-breakpoint
CREATE INDEX `packing_categories_list_sort_idx` ON `packing_categories` (`list_id`,`sort_order`);--> statement-breakpoint
CREATE UNIQUE INDEX `packing_categories_list_name_unq` ON `packing_categories` (`list_id`,`name`);--> statement-breakpoint
CREATE TABLE `packing_category_members` (
	`id` text PRIMARY KEY NOT NULL,
	`organization_id` text NOT NULL,
	`category_id` text NOT NULL,
	`user_id` text,
	`created_at` integer NOT NULL,
	FOREIGN KEY (`organization_id`) REFERENCES `organization`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`category_id`) REFERENCES `packing_categories`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE INDEX `packing_category_members_org_idx` ON `packing_category_members` (`organization_id`,`category_id`);--> statement-breakpoint
CREATE UNIQUE INDEX `packing_category_members_unq` ON `packing_category_members` (`category_id`,`user_id`);--> statement-breakpoint
ALTER TABLE `packing_items` ADD `category_id` text REFERENCES packing_categories(id);--> statement-breakpoint
CREATE INDEX `packing_items_category_idx` ON `packing_items` (`organization_id`,`category_id`);