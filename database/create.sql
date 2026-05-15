CREATE DATABASE `profit_production`;

USE `profit_production`;

CREATE TABLE IF NOT EXISTS `deposit_tracking` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `deposit_id` bigint NOT NULL,
  `member_id` bigint NOT NULL,
  `currency_id` varchar(10) NOT NULL,
  `amount` decimal(34,18) NOT NULL,
  `fee` decimal(34,18) NOT NULL,
  `cash` decimal(34,18) NOT NULL,
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
);

CREATE TABLE IF NOT EXISTS `deposit_wallet` (
  `currency_id` varchar(10) NOT NULL,
  `total` decimal(34,18) NOT NULL DEFAULT '0.000000000000000000',
  `remaining` varchar(45) NOT NULL DEFAULT '0.000000000000000000',
  `spent` decimal(34,18) NOT NULL DEFAULT '0.000000000000000000',
  `created_at` datetime NOT NULL,
  `updated_at` datetime NOT NULL,
  PRIMARY KEY (`currency_id`)
);

CREATE TABLE IF NOT EXISTS `investors` (
  `id` int NOT NULL AUTO_INCREMENT,
  `uid` varchar(45) NOT NULL,
  `member_id` int NOT NULL,
  `rate` float NOT NULL,
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `disabled` tinyint NOT NULL DEFAULT '0',
  PRIMARY KEY (`id`)
);

CREATE TABLE IF NOT EXISTS `investor_trade_wallet` (
  `currency_id` varchar(10) NOT NULL,
  `total` decimal(34,18) NOT NULL DEFAULT '0.000000000000000000',
  `remaining` decimal(34,18) NOT NULL DEFAULT '0.000000000000000000',
  `spent` decimal(34,18) NOT NULL DEFAULT '0.000000000000000000',
  `created_at` datetime NOT NULL,
  `updated_at` datetime NOT NULL,
  PRIMARY KEY (`currency_id`)
);

CREATE TABLE IF NOT EXISTS `investor_withdraw_history` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `type` varchar(10) DEFAULT NULL,
  `member_id` varchar(20) NOT NULL,
  `currency_id` varchar(10) NOT NULL,
  `amount` decimal(38,14) NOT NULL,
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
);

CREATE TABLE IF NOT EXISTS `trade_tracking` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `trade_id` bigint NOT NULL,
  `member_id` varchar(45) NOT NULL,
  `type` varchar(10) NOT NULL,
  `order_id` bigint NOT NULL,
  `currency_id` varchar(10) NOT NULL,
  `value` decimal(34,18) NOT NULL,
  `fee` decimal(34,18) NOT NULL,
  `cash` decimal(34,18) NOT NULL,
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `isChecked` tinyint NOT NULL DEFAULT '0',
  PRIMARY KEY (`id`)
);

CREATE TABLE IF NOT EXISTS `trade_wallet` (
  `currency_id` varchar(10) NOT NULL,
  `total` decimal(34,18) NOT NULL DEFAULT '0.000000000000000000',
  `remaining` decimal(34,18) NOT NULL DEFAULT '0.000000000000000000',
  `spent` decimal(34,18) NOT NULL DEFAULT '0.000000000000000000',
  `created_at` datetime NOT NULL,
  `updated_at` datetime NOT NULL,
  PRIMARY KEY (`currency_id`)
);

CREATE TABLE IF NOT EXISTS `withdraw_history` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `type` varchar(10) DEFAULT NULL,
  `member_id` varchar(20) NOT NULL,
  `currency_id` varchar(10) NOT NULL,
  `amount` decimal(38,14) NOT NULL,
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
);
