-- ============================================================
-- Eloquence Security — Database Schema (MySQL 8.4)
-- ============================================================
-- Acest fișier creează baza de date și toate tabelele necesare
-- pentru platforma Eloquence Security.
--
-- Utilizare:
--   mysql -u root -p < db.sql
-- sau în phpMyAdmin / MySQL Workbench: import db.sql
-- ============================================================

-- Creare bază de date
CREATE DATABASE IF NOT EXISTS `eloquence_security`
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE `eloquence_security`;

-- ============================================================
-- 1. CORE — Organizations
-- ============================================================

CREATE TABLE IF NOT EXISTS `organizations` (
  `id`          CHAR(26)     NOT NULL PRIMARY KEY,
  `name`        VARCHAR(200) NOT NULL,
  `slug`        VARCHAR(100) NOT NULL UNIQUE,
  `plan`        VARCHAR(50)  NOT NULL DEFAULT 'starter',
  `isActive`    TINYINT(1)   NOT NULL DEFAULT 1,
  `createdAt`   DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updatedAt`   DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX `idx_org_slug` (`slug`),
  INDEX `idx_org_active` (`isActive`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- 2. IDENTITY — Users, Roles, Permissions
-- ============================================================

CREATE TABLE IF NOT EXISTS `users` (
  `id`            CHAR(26)     NOT NULL PRIMARY KEY,
  `email`         VARCHAR(255) NOT NULL UNIQUE,
  `passwordHash`  VARCHAR(255) NOT NULL,
  `firstName`     VARCHAR(100) NOT NULL,
  `lastName`      VARCHAR(100) NOT NULL,
  `avatarUrl`     VARCHAR(500) DEFAULT NULL,
  `isActive`      TINYINT(1)   NOT NULL DEFAULT 1,
  `emailVerified` DATETIME     DEFAULT NULL,
  `createdAt`     DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updatedAt`     DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX `idx_user_email` (`email`),
  INDEX `idx_user_active` (`isActive`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `roles` (
  `id`          CHAR(26)     NOT NULL PRIMARY KEY,
  `name`        VARCHAR(100) NOT NULL,
  `description` TEXT         DEFAULT NULL,
  `isSystem`    TINYINT(1)   NOT NULL DEFAULT 0,
  `createdAt`   DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updatedAt`   DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX `idx_role_name` (`name`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `permissions` (
  `id`          CHAR(26)     NOT NULL PRIMARY KEY,
  `name`        VARCHAR(100) NOT NULL UNIQUE,
  `resource`    VARCHAR(100) NOT NULL,
  `action`      VARCHAR(50)  NOT NULL,
  `description` TEXT         DEFAULT NULL,
  `createdAt`   DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX `idx_perm_resource_action` (`resource`, `action`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `role_permissions` (
  `id`           CHAR(26) NOT NULL PRIMARY KEY,
  `roleId`       CHAR(26) NOT NULL,
  `permissionId` CHAR(26) NOT NULL,
  `createdAt`    DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY `uq_role_perm` (`roleId`, `permissionId`),
  INDEX `idx_rp_role` (`roleId`),
  INDEX `idx_rp_perm` (`permissionId`),
  CONSTRAINT `fk_rp_role` FOREIGN KEY (`roleId`) REFERENCES `roles`(`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_rp_perm` FOREIGN KEY (`permissionId`) REFERENCES `permissions`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `memberships` (
  `id`             CHAR(26) NOT NULL PRIMARY KEY,
  `userId`         CHAR(26) NOT NULL,
  `organizationId` CHAR(26) NOT NULL,
  `roleId`         CHAR(26) NOT NULL,
  `isOwner`        TINYINT(1) NOT NULL DEFAULT 0,
  `isActive`       TINYINT(1) NOT NULL DEFAULT 1,
  `createdAt`      DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updatedAt`      DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY `uq_user_org` (`userId`, `organizationId`),
  INDEX `idx_mem_org` (`organizationId`),
  INDEX `idx_mem_user` (`userId`),
  CONSTRAINT `fk_mem_user` FOREIGN KEY (`userId`) REFERENCES `users`(`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_mem_org` FOREIGN KEY (`organizationId`) REFERENCES `organizations`(`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_mem_role` FOREIGN KEY (`roleId`) REFERENCES `roles`(`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- 3. ASSETS
-- ============================================================

CREATE TABLE IF NOT EXISTS `assets` (
  `id`             CHAR(26)     NOT NULL PRIMARY KEY,
  `organizationId` CHAR(26)     NOT NULL,
  `name`           VARCHAR(200) NOT NULL,
  `type`           VARCHAR(100) NOT NULL,
  `criticality`    VARCHAR(20)  NOT NULL DEFAULT 'medium',
  `owner`          VARCHAR(200) DEFAULT NULL,
  `ipAddress`      VARCHAR(45)  DEFAULT NULL,
  `domain`         VARCHAR(255) DEFAULT NULL,
  `isActive`       TINYINT(1)   NOT NULL DEFAULT 1,
  `createdAt`      DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updatedAt`      DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX `idx_asset_org` (`organizationId`),
  INDEX `idx_asset_type` (`type`),
  INDEX `idx_asset_crit` (`criticality`),
  INDEX `idx_asset_active` (`isActive`),
  CONSTRAINT `fk_asset_org` FOREIGN KEY (`organizationId`) REFERENCES `organizations`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- 4. VULNERABILITIES — CVE, CWE, Asset-Vulnerability mapping
-- ============================================================

CREATE TABLE IF NOT EXISTS `cves` (
  `id`          CHAR(26)     NOT NULL PRIMARY KEY,
  `cveId`       VARCHAR(50)  NOT NULL UNIQUE,
  `title`       VARCHAR(500) NOT NULL,
  `description` TEXT         DEFAULT NULL,
  `cvssV2`      FLOAT        DEFAULT NULL,
  `cvssV3`      FLOAT        DEFAULT NULL,
  `severity`    VARCHAR(20)  NOT NULL,
  `published`   DATETIME     DEFAULT NULL,
  `modified`    DATETIME     DEFAULT NULL,
  `references`  TEXT         DEFAULT NULL,
  `createdAt`   DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX `idx_cve_id` (`cveId`),
  INDEX `idx_cve_severity` (`severity`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `asset_vulnerabilities` (
  `id`             CHAR(26)    NOT NULL PRIMARY KEY,
  `assetId`        CHAR(26)    NOT NULL,
  `cveId`          CHAR(26)    NOT NULL,
  `organizationId` CHAR(26)    NOT NULL,
  `status`         VARCHAR(30) NOT NULL DEFAULT 'open',
  `severity`       VARCHAR(20) NOT NULL,
  `remediation`    TEXT        DEFAULT NULL,
  `discoveredAt`   DATETIME    NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `resolvedAt`     DATETIME    DEFAULT NULL,
  `createdAt`      DATETIME    NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX `idx_av_asset` (`assetId`),
  INDEX `idx_av_cve` (`cveId`),
  INDEX `idx_av_org` (`organizationId`),
  INDEX `idx_av_status` (`status`),
  CONSTRAINT `fk_av_asset` FOREIGN KEY (`assetId`) REFERENCES `assets`(`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_av_cve` FOREIGN KEY (`cveId`) REFERENCES `cves`(`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_av_org` FOREIGN KEY (`organizationId`) REFERENCES `organizations`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- 5. THREAT INTELLIGENCE — Indicators, Threat Actors, Campaigns
-- ============================================================

CREATE TABLE IF NOT EXISTS `indicators` (
  `id`          CHAR(26)     NOT NULL PRIMARY KEY,
  `type`        VARCHAR(50)  NOT NULL,
  `value`       VARCHAR(500) NOT NULL,
  `confidence`  INT          NOT NULL DEFAULT 50,
  `source`      VARCHAR(200) DEFAULT NULL,
  `firstSeen`   DATETIME     DEFAULT NULL,
  `lastSeen`    DATETIME     DEFAULT NULL,
  `isActive`    TINYINT(1)   NOT NULL DEFAULT 1,
  `createdAt`   DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX `idx_ind_type` (`type`),
  INDEX `idx_ind_value` (`value`(191)),
  INDEX `idx_ind_active` (`isActive`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `threat_actors` (
  `id`              CHAR(26)     NOT NULL PRIMARY KEY,
  `name`            VARCHAR(200) NOT NULL,
  `alias`           VARCHAR(200) DEFAULT NULL,
  `motivation`      VARCHAR(200) DEFAULT NULL,
  `sophistication`  VARCHAR(50)  DEFAULT NULL,
  `createdAt`       DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX `idx_ta_name` (`name`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `campaigns` (
  `id`            CHAR(26)     NOT NULL PRIMARY KEY,
  `name`          VARCHAR(200) NOT NULL,
  `threatActorId` CHAR(26)     DEFAULT NULL,
  `description`   TEXT         DEFAULT NULL,
  `startDate`     DATETIME     DEFAULT NULL,
  `endDate`       DATETIME     DEFAULT NULL,
  `isActive`      TINYINT(1)   NOT NULL DEFAULT 1,
  `createdAt`     DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX `idx_camp_ta` (`threatActorId`),
  INDEX `idx_camp_active` (`isActive`),
  CONSTRAINT `fk_camp_ta` FOREIGN KEY (`threatActorId`) REFERENCES `threat_actors`(`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `indicator_campaigns` (
  `id`          CHAR(26) NOT NULL PRIMARY KEY,
  `indicatorId` CHAR(26) NOT NULL,
  `campaignId`  CHAR(26) NOT NULL,
  UNIQUE KEY `uq_ind_camp` (`indicatorId`, `campaignId`),
  INDEX `idx_ic_ind` (`indicatorId`),
  INDEX `idx_ic_camp` (`campaignId`),
  CONSTRAINT `fk_ic_ind` FOREIGN KEY (`indicatorId`) REFERENCES `indicators`(`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_ic_camp` FOREIGN KEY (`campaignId`) REFERENCES `campaigns`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- 6. INCIDENTS
-- ============================================================

CREATE TABLE IF NOT EXISTS `incidents` (
  `id`             CHAR(26)     NOT NULL PRIMARY KEY,
  `organizationId` CHAR(26)     NOT NULL,
  `title`          VARCHAR(300) NOT NULL,
  `description`    TEXT         DEFAULT NULL,
  `severity`       VARCHAR(20)  NOT NULL DEFAULT 'medium',
  `status`         VARCHAR(30)  NOT NULL DEFAULT 'open',
  `assignedTo`     CHAR(26)     DEFAULT NULL,
  `startedAt`      DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `resolvedAt`     DATETIME     DEFAULT NULL,
  `createdAt`      DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updatedAt`      DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX `idx_inc_org` (`organizationId`),
  INDEX `idx_inc_severity` (`severity`),
  INDEX `idx_inc_status` (`status`),
  INDEX `idx_inc_created` (`createdAt`),
  CONSTRAINT `fk_inc_org` FOREIGN KEY (`organizationId`) REFERENCES `organizations`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `incident_events` (
  `id`          CHAR(26)     NOT NULL PRIMARY KEY,
  `incidentId`  CHAR(26)     NOT NULL,
  `title`       VARCHAR(300) NOT NULL,
  `description` TEXT         DEFAULT NULL,
  `occurredAt`  DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `createdAt`   DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX `idx_ie_incident` (`incidentId`),
  INDEX `idx_ie_occurred` (`occurredAt`),
  CONSTRAINT `fk_ie_incident` FOREIGN KEY (`incidentId`) REFERENCES `incidents`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- 7. AUDIT & ENTERPRISE
-- ============================================================

CREATE TABLE IF NOT EXISTS `audit_logs` (
  `id`             CHAR(26)     NOT NULL PRIMARY KEY,
  `organizationId` CHAR(26)     NOT NULL,
  `userId`         CHAR(26)     DEFAULT NULL,
  `action`         VARCHAR(100) NOT NULL,
  `entity`         VARCHAR(100) NOT NULL,
  `entityId`       CHAR(26)     DEFAULT NULL,
  `metadata`       JSON         DEFAULT NULL,
  `ipAddress`      VARCHAR(45)  DEFAULT NULL,
  `userAgent`      VARCHAR(500) DEFAULT NULL,
  `createdAt`      DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX `idx_al_org` (`organizationId`),
  INDEX `idx_al_user` (`userId`),
  INDEX `idx_al_action` (`action`),
  INDEX `idx_al_created` (`createdAt`),
  CONSTRAINT `fk_al_org` FOREIGN KEY (`organizationId`) REFERENCES `organizations`(`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_al_user` FOREIGN KEY (`userId`) REFERENCES `users`(`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `api_keys` (
  `id`             CHAR(26)     NOT NULL PRIMARY KEY,
  `name`           VARCHAR(200) NOT NULL,
  `keyPrefix`      VARCHAR(20)  NOT NULL,
  `keyHash`        VARCHAR(255) NOT NULL,
  `organizationId` CHAR(26)     NOT NULL,
  `userId`         CHAR(26)     NOT NULL,
  `isActive`       TINYINT(1)   NOT NULL DEFAULT 1,
  `expiresAt`      DATETIME     DEFAULT NULL,
  `lastUsedAt`     DATETIME     DEFAULT NULL,
  `createdAt`      DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX `idx_ak_org` (`organizationId`),
  INDEX `idx_ak_active` (`isActive`),
  CONSTRAINT `fk_ak_org` FOREIGN KEY (`organizationId`) REFERENCES `organizations`(`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_ak_user` FOREIGN KEY (`userId`) REFERENCES `users`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- 8. SEED DATA — Date inițiale
-- ============================================================

-- Roluri de sistem
INSERT INTO `roles` (`id`, `name`, `description`, `isSystem`) VALUES
  ('role_super_admin', 'Super Administrator', 'Acces complet la întreaga platformă', 1),
  ('role_org_admin', 'Organization Administrator', 'Acces complet în cadrul organizației', 1),
  ('role_soc_analyst', 'SOC Analyst', 'Monitorizare, alerte, incidente', 1),
  ('role_security_eng', 'Security Engineer', 'Vulnerabilități, active, threat intel', 1),
  ('role_compliance', 'Compliance Officer', 'GRC, controale, dovezi', 1),
  ('role_auditor', 'Auditor', 'Acces read-only pentru audit', 1),
  ('role_readonly', 'Read-only User', 'Acces read-only general', 1)
ON DUPLICATE KEY UPDATE `name` = VALUES(`name`);

-- Permisiuni de bază
INSERT INTO `permissions` (`id`, `name`, `resource`, `action`, `description`) VALUES
  ('perm_assets_read', 'assets.read', 'assets', 'read', 'Vizualizare active'),
  ('perm_assets_write', 'assets.write', 'assets', 'write', 'Creare/editare active'),
  ('perm_incidents_read', 'incidents.read', 'incidents', 'read', 'Vizualizare incidente'),
  ('perm_incidents_write', 'incidents.write', 'incidents', 'write', 'Creare/editare incidente'),
  ('perm_vulns_read', 'vulnerabilities.read', 'vulnerabilities', 'read', 'Vizualizare vulnerabilități'),
  ('perm_vulns_write', 'vulnerabilities.write', 'vulnerabilities', 'write', 'Creare/editare vulnerabilități'),
  ('perm_ti_read', 'threat-intel.read', 'threat-intel', 'read', 'Vizualizare threat intelligence'),
  ('perm_reports_read', 'reports.read', 'reports', 'read', 'Vizualizare rapoarte'),
  ('perm_admin_read', 'admin.read', 'admin', 'read', 'Vizualizare administrare'),
  ('perm_admin_write', 'admin.write', 'admin', 'write', 'Gestionare utilizatori și setări')
ON DUPLICATE KEY UPDATE `name` = VALUES(`name`);

-- Asociere permisiuni la rolul de Organization Administrator
INSERT INTO `role_permissions` (`id`, `roleId`, `permissionId`) VALUES
  ('rp_01', 'role_org_admin', 'perm_assets_read'),
  ('rp_02', 'role_org_admin', 'perm_assets_write'),
  ('rp_03', 'role_org_admin', 'perm_incidents_read'),
  ('rp_04', 'role_org_admin', 'perm_incidents_write'),
  ('rp_05', 'role_org_admin', 'perm_vulns_read'),
  ('rp_06', 'role_org_admin', 'perm_vulns_write'),
  ('rp_07', 'role_org_admin', 'perm_ti_read'),
  ('rp_08', 'role_org_admin', 'perm_reports_read'),
  ('rp_09', 'role_org_admin', 'perm_admin_read'),
  ('rp_10', 'role_org_admin', 'perm_admin_write')
ON DUPLICATE KEY UPDATE `roleId` = VALUES(`roleId`);

-- ============================================================
-- VERIFICARE
-- ============================================================

SELECT 'Database eloquence_security created successfully!' AS status;
SELECT COUNT(*) AS total_tables FROM information_schema.tables WHERE table_schema = 'eloquence_security';
SELECT COUNT(*) AS total_roles FROM roles;
SELECT COUNT(*) AS total_permissions FROM permissions;
