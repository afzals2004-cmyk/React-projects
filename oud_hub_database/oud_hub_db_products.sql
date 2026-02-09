-- MySQL dump 10.13  Distrib 8.0.36, for Win64 (x86_64)
--
-- Host: localhost    Database: oud_hub_db
-- ------------------------------------------------------
-- Server version	8.0.36

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `products`
--

DROP TABLE IF EXISTS `products`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `products` (
  `id` int NOT NULL,
  `name` varchar(255) NOT NULL,
  `category` varchar(100) DEFAULT NULL,
  `price` decimal(10,2) DEFAULT NULL,
  `image` text,
  `description` text,
  `accords` text,
  `in_stock` tinyint(1) DEFAULT '1',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `products`
--

LOCK TABLES `products` WRITE;
/*!40000 ALTER TABLE `products` DISABLE KEYS */;
INSERT INTO `products` VALUES (101,'Parisian Rose','French Perfumes',130.00,'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?q=80&w=800&auto=format&fit=crop','A romantic bouquet of fresh roses from the heart of Paris, blended with subtle notes of vanilla and white musk.','[\"Rose\",\"Floral\",\"Powdery\",\"Musky\"]',1,'2025-12-18 18:19:58'),(102,'Eiffel Gold','French Perfumes',145.00,'https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=800&auto=format&fit=crop','An opulent fragrance inspired by the city of lights. Sparkling citrus top notes meet a heart of golden amber.','[\"Citrus\",\"Amber\",\"Woody\",\"Fresh\"]',1,'2025-12-18 18:19:58'),(103,'Lavender Mist','French Perfumes',115.00,'https://images.unsplash.com/photo-1523293188086-b15e4af18e6c?q=80&w=800&auto=format&fit=crop','Calming lavender fields of Provence captured in a bottle. A fresh, clean scent for everyday elegance.','[\"Lavender\",\"Aromatic\",\"Fresh Spicy\",\"Herbal\"]',1,'2025-12-18 18:19:58'),(104,'Champs Élysées','French Perfumes',160.00,'https://images.unsplash.com/photo-1594035910387-fea4779426e9?q=80&w=800&auto=format&fit=crop','Sophisticated and chic. A complex blend of jasmine, bergamot, and sandalwood representing the fashion capital.','[\"White Floral\",\"Woody\",\"Citrus\",\"Sweet\"]',1,'2025-12-18 18:19:58'),(105,'Versailles Night','French Perfumes',125.00,'https://images.unsplash.com/photo-1615634260167-c8cdede054de?q=80&w=800&auto=format&fit=crop','Dark, mysterious, and royal. Deep patchouli and iris create an unforgettable evening fragrance.','[\"Patchouli\",\"Iris\",\"Earthy\",\"Dark\"]',1,'2025-12-18 18:19:58'),(301,'Royal Oud','Middle Eastern Perfumes',180.00,'https://images.unsplash.com/photo-1615634260167-c8cdede054de?q=80&w=800&auto=format&fit=crop','The crown jewel of perfumes. Authentic Cambodian oud blended with rare spices.','[\"Oud\",\"Woody\",\"Warm Spicy\",\"Balsamic\"]',1,'2025-12-18 18:19:58'),(302,'Desert Amber','Middle Eastern Perfumes',165.00,'https://images.unsplash.com/photo-1587017539504-67cfbddac569?q=80&w=800&auto=format&fit=crop','Warm and enveloping like the desert sands. Rich amber and vanilla create a comforting aura.','[\"Amber\",\"Vanilla\",\"Powdery\",\"Sweet\"]',1,'2025-12-18 18:19:58'),(303,'Sultan\'s Musk','Middle Eastern Perfumes',190.00,'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?q=80&w=800&auto=format&fit=crop','Powerful and long-lasting. Pure white musk with a touch of floral sweetness.','[\"Musky\",\"Powdery\",\"Floral\",\"Clean\"]',1,'2025-12-18 18:19:58'),(304,'Arabian Nights','Middle Eastern Perfumes',170.00,'https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=800&auto=format&fit=crop','Mysterious and enchanting. Frankincense and myrrh weave a tale of ancient traditions.','[\"Smoky\",\"Resinous\",\"Balsamic\",\"Woody\"]',1,'2025-12-18 18:19:58'),(305,'Oud Ispahan','Middle Eastern Perfumes',200.00,'https://images.unsplash.com/photo-1523293188086-b15e4af18e6c?q=80&w=800&auto=format&fit=crop','A classic combination of rose and oud. Elegant, intense, and absolutely captivating.','[\"Rose\",\"Oud\",\"Floral\",\"Woody\"]',1,'2025-12-18 18:19:58'),(501,'Goddess (Burberry)','French Perfumes',550.00,'/goddess_perfume.png','The power within. A unique aromatic gourmand fragrance led by a trio of vanillas.','[\"Vanilla\",\"Lavender\",\"Fresh Spicy\",\"Cacao\",\"Sweet\"]',1,'2025-12-18 18:19:58'),(502,'Althaïr (Parfums de Marly)','French Perfumes',450.00,'/althair_perfume.png','A modern ode to vanilla, warm and fresh, elegant and sensual.','[\"Sweet\",\"Vanilla\",\"Warm Spicy\",\"Cinnamon\",\"Aromatic\",\"Musky\",\"Powdery\",\"Citrus\",\"Amber\",\"White Floral\"]',1,'2025-12-18 18:19:58'),(601,'Imperial Valley','Gissah',600.00,'/imperial_valley_perfume.png','An exquisite blend that captures the essence of luxury. For Women and Men.','[\"Oud\",\"Leather\",\"Amber\",\"Aromatic\",\"Fresh Spicy\"]',0,'2025-12-18 18:19:58'),(701,'Rose de Grasse Oil','French Attar',85.00,'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?q=80&w=800&auto=format&fit=crop','Pure, concentrated essence of Centifolia roses from Grasse. A single drop blooms for hours.','[\"Rose\",\"Floral\",\"Fresh\",\"Sweet\"]',1,'2025-12-18 18:19:58'),(702,'L\'Oranger Concentré','French Attar',80.00,'https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=800&auto=format&fit=crop','Intense orange blossom absolute with a hint of wild honey.','[\"White Floral\",\"Citrus\",\"Sweet\",\"Honey\"]',1,'2025-12-18 18:19:58'),(901,'Dehn Al Oud Cambodi','Middle Eastern Attar',250.00,'https://images.unsplash.com/photo-1587017539504-67cfbddac569?q=80&w=800&auto=format&fit=crop','Aged Cambodian oud oil. Dark, woodsy, and incredibly potent.','[\"Oud\",\"Woody\",\"Animalic\",\"Leathery\"]',1,'2025-12-18 18:19:58'),(902,'Musk Tahara','Middle Eastern Attar',60.00,'https://images.unsplash.com/photo-1523293188086-b15e4af18e6c?q=80&w=800&auto=format&fit=crop','Thick, creamy white musk. The scent of purity and cleanliness.','[\"Musky\",\"Powdery\",\"Clean\",\"Soap\"]',1,'2025-12-18 18:19:58'),(1101,'Layali Al Arab','Arabic Perfumes',160.00,'https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=800&auto=format&fit=crop','A mystical blend of saffron, rose, and amber that evokes the magic of Arabian nights.','[\"Amber\",\"Rose\",\"Warm Spicy\",\"Sweet\"]',1,'2025-12-18 18:19:58'),(1102,'Oud Malaki','Arabic Perfumes',195.00,'https://images.unsplash.com/photo-1615634260167-c8cdede054de?q=80&w=800&auto=format&fit=crop','Royal Oud. A commanding fragrance with deep woody notes and a touch of leather.','[\"Oud\",\"Leather\",\"Woody\",\"Smoky\"]',1,'2025-12-18 18:19:58'),(1201,'Mukhallat Emirate','Arabic Attar',95.00,'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?q=80&w=800&auto=format&fit=crop','A traditional Emirati blend of floral oils, saffron, and musk.','[\"Floral\",\"Musky\",\"Spicy\",\"Oriental\"]',1,'2025-12-18 18:19:58'),(1202,'Amber Oudh Oil','Arabic Attar',120.00,'https://images.unsplash.com/photo-1587017539504-67cfbddac569?q=80&w=800&auto=format&fit=crop','Pure, thick amber oil infused with chips of agarwood.','[\"Amber\",\"Oud\",\"Balsamic\",\"Warm\"]',1,'2025-12-18 18:19:58');
/*!40000 ALTER TABLE `products` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2025-12-23 10:33:42
