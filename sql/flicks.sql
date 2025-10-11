-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Oct 11, 2025 at 09:54 AM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `flicks`
--

-- --------------------------------------------------------

--
-- Table structure for table `bookings`
--

CREATE TABLE `bookings` (
  `id` int(10) UNSIGNED NOT NULL,
  `user_id` int(10) UNSIGNED NOT NULL,
  `showtime_id` int(10) UNSIGNED NOT NULL,
  `status` enum('pending','confirmed','cancelled') NOT NULL DEFAULT 'pending',
  `total_amount` decimal(10,2) NOT NULL DEFAULT 0.00,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `bookings`
--

INSERT INTO `bookings` (`id`, `user_id`, `showtime_id`, `status`, `total_amount`, `created_at`) VALUES
(1, 1, 1, 'confirmed', 80.00, '2025-08-18 03:44:29'),
(6, 1, 1, 'confirmed', 58.00, '2025-08-21 05:42:05'),
(7, 1, 1, 'confirmed', 90.00, '2025-08-21 05:42:43'),
(11, 1, 1, 'pending', 44.00, '2025-08-22 14:22:44'),
(23, 1, 1, 'confirmed', 18.00, '2025-08-27 04:56:33'),
(24, 1, 4, 'confirmed', 22.00, '2025-08-27 05:06:23'),
(25, 1, 3, 'cancelled', 22.00, '2025-08-27 05:22:33'),
(26, 1, 3, 'confirmed', 44.00, '2025-09-06 09:07:50'),
(27, 1, 4, 'confirmed', 54.00, '2025-09-15 06:11:22'),
(28, 1, 3, 'confirmed', 18.00, '2025-09-15 22:43:15'),
(29, 8, 1, 'confirmed', 18.00, '2025-09-15 23:45:18'),
(30, 8, 1, 'cancelled', 14.00, '2025-09-16 06:32:43'),
(31, 8, 1, 'cancelled', 14.00, '2025-09-16 07:03:21'),
(32, 8, 1, 'confirmed', 22.00, '2025-09-16 08:02:28'),
(33, 8, 3, 'confirmed', 18.00, '2025-09-16 08:08:41'),
(34, 8, 3, 'confirmed', 22.00, '2025-09-16 08:14:41'),
(35, 8, 1, 'confirmed', 18.00, '2025-09-16 10:40:59'),
(36, 8, 3, 'confirmed', 18.00, '2025-09-16 11:17:04'),
(37, 8, 3, 'confirmed', 14.00, '2025-09-16 11:56:15'),
(38, 8, 1, 'confirmed', 130.00, '2025-09-16 14:05:50'),
(39, 8, 3, 'confirmed', 54.00, '2025-09-17 05:08:59'),
(40, 8, 3, 'confirmed', 22.00, '2025-09-17 05:51:55'),
(41, 8, 3, 'confirmed', 14.00, '2025-09-25 05:45:49'),
(42, 16, 1, 'confirmed', 28.00, '2025-09-25 07:05:55'),
(43, 1, 5, 'confirmed', 154.00, '2025-09-25 14:00:24');

-- --------------------------------------------------------

--
-- Table structure for table `booking_seats`
--

CREATE TABLE `booking_seats` (
  `id` int(10) UNSIGNED NOT NULL,
  `booking_id` int(10) UNSIGNED NOT NULL,
  `showtime_id` int(10) UNSIGNED NOT NULL,
  `seat_label` varchar(8) NOT NULL,
  `category` enum('Gold','Platinum','Box') NOT NULL,
  `price` decimal(8,2) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `booking_seats`
--

INSERT INTO `booking_seats` (`id`, `booking_id`, `showtime_id`, `seat_label`, `category`, `price`) VALUES
(1, 1, 1, 'A01', 'Gold', 22.00),
(2, 1, 1, 'A05', 'Gold', 22.00),
(3, 1, 1, 'D08', 'Gold', 22.00),
(4, 1, 1, 'L05', 'Box', 14.00),
(12, 6, 1, 'D05', 'Gold', 22.00),
(13, 6, 1, 'F12', 'Platinum', 18.00),
(14, 6, 1, 'G07', 'Platinum', 18.00),
(15, 7, 1, 'H05', 'Platinum', 18.00),
(16, 7, 1, 'H04', 'Platinum', 18.00),
(17, 7, 1, 'G04', 'Platinum', 18.00),
(18, 7, 1, 'F04', 'Platinum', 18.00),
(19, 7, 1, 'E04', 'Platinum', 18.00),
(30, 11, 1, 'A09', 'Gold', 22.00),
(31, 11, 1, 'A10', 'Gold', 22.00),
(44, 23, 1, 'E06', 'Platinum', 18.00),
(45, 24, 4, 'A01', 'Gold', 22.00),
(47, 26, 3, 'A03', 'Gold', 22.00),
(48, 26, 3, 'A04', 'Gold', 22.00),
(49, 27, 4, 'E06', 'Platinum', 18.00),
(50, 27, 4, 'E09', 'Platinum', 18.00),
(51, 27, 4, 'E10', 'Platinum', 18.00),
(52, 28, 3, 'E06', 'Platinum', 18.00),
(56, 32, 1, 'C01', 'Gold', 22.00),
(57, 33, 3, 'G04', 'Platinum', 18.00),
(58, 34, 3, 'A08', 'Gold', 22.00),
(59, 35, 1, 'H09', 'Platinum', 18.00),
(60, 36, 3, 'G10', 'Platinum', 18.00),
(61, 37, 3, 'I11', 'Box', 14.00),
(62, 38, 1, 'B06', 'Gold', 22.00),
(63, 38, 1, 'B10', 'Gold', 22.00),
(64, 38, 1, 'B12', 'Gold', 22.00),
(65, 38, 1, 'C12', 'Gold', 22.00),
(66, 38, 1, 'J09', 'Box', 14.00),
(67, 38, 1, 'J05', 'Box', 14.00),
(68, 38, 1, 'K01', 'Box', 14.00),
(69, 39, 3, 'C08', 'Gold', 22.00),
(70, 39, 3, 'F11', 'Platinum', 18.00),
(71, 39, 3, 'I06', 'Box', 14.00),
(72, 40, 3, 'B09', 'Gold', 22.00),
(73, 41, 3, 'I09', 'Box', 14.00),
(74, 42, 1, 'L12', 'Box', 14.00),
(75, 42, 1, 'L11', 'Box', 14.00),
(76, 43, 5, 'A01', 'Gold', 22.00),
(77, 43, 5, 'A02', 'Gold', 22.00),
(78, 43, 5, 'A03', 'Gold', 22.00),
(79, 43, 5, 'A04', 'Gold', 22.00),
(80, 43, 5, 'A05', 'Gold', 22.00),
(81, 43, 5, 'A06', 'Gold', 22.00),
(82, 43, 5, 'A07', 'Gold', 22.00);

-- --------------------------------------------------------

--
-- Table structure for table `movies`
--

CREATE TABLE `movies` (
  `id` int(10) UNSIGNED NOT NULL,
  `title` varchar(200) NOT NULL,
  `year` smallint(5) UNSIGNED DEFAULT NULL,
  `genre` varchar(60) DEFAULT NULL,
  `duration` smallint(5) UNSIGNED DEFAULT NULL,
  `rating` decimal(3,1) DEFAULT NULL,
  `poster_url` varchar(600) DEFAULT NULL,
  `trailer_url` varchar(600) DEFAULT NULL,
  `summary` text DEFAULT NULL,
  `featured` tinyint(1) NOT NULL DEFAULT 0,
  `price_tier` enum('Gold','Platinum','Box') DEFAULT 'Gold',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `movies`
--

INSERT INTO `movies` (`id`, `title`, `year`, `genre`, `duration`, `rating`, `poster_url`, `trailer_url`, `summary`, `featured`, `price_tier`, `created_at`) VALUES
(1, 'Dune: Part Two', 2024, 'Sci-Fi', 166, 8.6, 'https://upload.wikimedia.org/wikipedia/en/8/8e/Dune_%282021_film%29.jpg', 'https://www.youtube.com/embed/U2Qp5pL3ovA', 'Paul Atreides unites with Chani...', 1, 'Gold', '2025-08-18 02:26:42'),
(2, 'Inside Out 2', 2024, 'Animation', 95, 7.8, 'https://upload.wikimedia.org/wikipedia/en/f/f7/Inside_Out_2_poster.jpg', 'https://www.youtube.com/embed/LEjhY15eCx0', 'New emotions join the crew...', 1, 'Platinum', '2025-08-18 02:26:42'),
(4, 'Night Always Comes', 2025, 'Action/Thriller', 108, 7.8, 'https://upload.wikimedia.org/wikipedia/en/3/30/Night_Always_Comes_poster.jpg', 'https://youtu.be/Gd44vTsTUhs', 'Risking everything to secure a future for herself and her brother, Lynette sets out on a dangerous odyssey, confronting her own dark past.', 1, 'Gold', '2025-08-22 14:49:30'),
(5, 'The Unlikely Pilgrimage of Harold Fry', 2023, 'Drama', 108, 6.8, 'https://upload.wikimedia.org/wikipedia/en/0/0c/Unlikely_pilgrimage_of_harold_fry.jpg', 'https://www.youtube.com/embed/2bKbeDVwCEA', 'A seemingly unremarkable man in his sixties named Harold one day learns that his old friend Queenie is dying. He goes to mail a letter, only to keep walking for over 700km until he reaches Queenie\'s hospice, much to the despair of his wife Maureen.', 1, 'Box', '2025-08-22 14:58:38'),
(6, 'The Lost Daughter', 2021, 'Drama', 121, 6.7, 'https://upload.wikimedia.org/wikipedia/en/0/0b/The_Lost_Daughter_%28film%29.jpg', 'https://www.youtube.com/embed/xNq9YOfL0Zs', 'A middle-aged woman\'s seaside vacation goes awry because of her fixation on a mother-daughter duo in a nearby villa, which awakens some of her dark memories from the past.', 1, 'Platinum', '2025-08-22 15:00:53'),
(8, 'News of the World', 2020, 'Western/Adventure', 119, 6.8, 'https://upload.wikimedia.org/wikipedia/en/9/94/News_of_the_World_film_poster.png', 'https://www.youtube.com/embed/SG_EVA58P-g', 'Five years after the end of the Civil War, Capt. Jefferson Kyle Kidd crosses paths with a 10-year-old girl taken by the Kiowa people. Forced to return to her aunt and uncle, Kidd agrees to escort the child across the harsh and unforgiving plains of Texas. However, the long journey soon turns into a fight for survival as the traveling companions encounter danger at every turn -- both human and natural.', 1, 'Platinum', '2025-08-22 15:08:08'),
(9, 'Blade of the 47 Ronin', 2022, 'Action/Thriller', 106, 8.9, 'https://upload.wikimedia.org/wikipedia/en/thumb/3/31/Blade_of_the_47_Ronin_poster.jpg/250px-Blade_of_the_47_Ronin_poster.jpg', 'https://www.youtube.com/watch?v=xWN2iVRlqek', 'A witch named Yurei, whose ancestor was killed by one of the 47 Ronin, shows up to take revenge. Only Luna, descendant of the 47 Ronin, can defeat her. Luna and the Samurai must use all their skills to fight Yurei.', 1, '', '2025-08-17 18:17:35'),
(11, 'The Wave', 2015, 'Action/Thriller', 104, 6.6, 'https://upload.wikimedia.org/wikipedia/en/thumb/3/3b/The_Wave_%282015_film%29.jpg/250px-The_Wave_%282015_film%29.jpg', 'https://www.youtube.com/watch?v=QPIOV-tCaEU', 'An experienced geologist discovers that a tsunami will soon hit the city of Geiranger, Norway. He must find a way to help the townsfolk and his family by taking them somewhere safe.', 1, 'Gold', '2025-08-22 05:05:52'),
(18, 'Die Hard', 1988, 'Action/Thriller', 132, 8.2, 'https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcSo4rynrhfsiBKcV57MBiwg66Nk91gp2OtOWsGMQzkOeAbBByN3', 'https://www.youtube.com/embed/jaJuwKCmJbY', 'NYPD officer John McClane fights terrorists in a Los Angeles skyscraper.', 0, 'Gold', '2025-09-22 09:36:30'),
(19, 'John Wick', 2014, 'Action/Thriller', 101, 7.4, 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ_Xto6NH4ScUUk7siU7ZjjFizGSHPs_403QVXwVqXqzozDIG1S', 'https://www.youtube.com/embed/SYqXn_YIU5Q', 'An ex-hitman comes out of retirement to track down gangsters who killed his dog.', 0, 'Platinum', '2025-09-22 09:36:30'),
(20, 'The Dark Knight', 2008, 'Action/Thriller', 152, 9.0, 'https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcQkUywIUXDjHSQJIaNHYVs08osgBpF5Ot-xmB_omyEZeeRP9Xug', 'https://www.youtube.com/embed/EXeTwQWrcwY', 'Batman faces the Joker, a criminal mastermind who plunges Gotham into chaos.', 1, 'Gold', '2025-09-22 09:36:30'),
(21, 'Mad Max: Fury Road', 2015, 'Action/Thriller', 120, 8.1, 'https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcQm-wNVkJz1g27KBqQY4giMITNnOakqStQDLx6XNQA5etEXzckT', 'https://www.youtube.com/embed/hEJnMQG9ev8', 'In a desert wasteland, Max and Furiosa flee a tyrant warlord.', 0, 'Box', '2025-09-22 09:36:30'),
(22, 'Mission: Impossible – Fallout', 2018, 'Action/Thriller', 147, 7.7, 'https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcQc7wDx6Ohosnps_pCRlk6jL7DAWcqxWwz1-zW4vU37X47gNOQy', 'https://www.youtube.com/embed/wb49-oV0F78', 'Ethan Hunt and the IMF race to prevent nuclear catastrophe.', 0, 'Gold', '2025-09-22 09:36:30'),
(23, 'Taken', 2008, 'Action/Thriller', 93, 7.8, 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ8ENq4VS0KzRsRZNeU4JNJNZ6DxD6TlVa9Ha1hPqTYolhYNxfn', 'https://www.youtube.com/embed/XK9zL0ze9O4', 'A retired CIA agent must rescue his kidnapped daughter in Paris.', 0, 'Platinum', '2025-09-22 09:36:30'),
(24, 'Casino Royale', 2006, 'Action/Thriller', 144, 8.0, 'https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcS9hpLZnBJfdSTKkg-kiMkBY5sZWDLLkzhamuA1q9LK2RgwlpfA', 'https://www.youtube.com/embed/FaCoZhLJxYo', 'James Bond must bankrupt a terrorist financier in a high-stakes poker game.', 0, 'Gold', '2025-09-22 09:36:30'),
(25, 'Speed', 1994, 'Action/Thriller', 116, 7.2, 'https://m.media-amazon.com/images/I/61TemXK3fKL._AC_.jpg', 'https://www.youtube.com/embed/8piqd2BWeGI', 'A young cop must stop a bomb from exploding on a city bus.', 0, 'Box', '2025-09-22 09:36:30'),
(26, 'The Bourne Identity', 2002, 'Action/Thriller', 119, 7.9, 'https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcSKlr3mjdlLCEgMDNYr3ejyNUoIdSJfpahMoo_RWr8mh4emV8gdfST7JrgFKs04Yd7YbiKMAQ', 'https://www.youtube.com/embed/xeWC99nbOO4', 'A man with amnesia discovers his past as a CIA assassin.', 0, 'Gold', '2025-09-22 09:36:30'),
(27, 'Heat', 1995, 'Action/Thriller', 170, 8.3, 'https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcS_dv9ugR1NRJaeP6NxN8xMf6qk8UYTmJ1SJwjUx_dYZpsl8dhW', 'https://www.youtube.com/embed/PpAhjOvQVj0', 'A master criminal and a detective face off in Los Angeles.', 0, 'Platinum', '2025-09-22 09:36:30'),
(28, 'Toy Story', 1995, 'Animation', 81, 8.3, 'https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcRupIcDWe6uTu4kGLu-GVQ_vt08sFGUhnHK_9ZBYDZ2lE55vtJW5o0KosiOmhBYPUaWVKpT', 'https://www.youtube.com/embed/6F8k_cJ3JPA', 'Toys come to life when their owner isn’t looking.', 1, 'Gold', '2025-09-22 09:36:30'),
(29, 'Finding Nemo', 2003, 'Animation', 100, 8.1, 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS_L85MrBiZe4VhDdeGczFkEryBaUSm9OxNBW79a2ABLzpLCTdH5qasRt11inzqTTUXk2-G', 'https://www.youtube.com/embed/UDEGqKJVt9k', 'A clownfish crosses the ocean to rescue his son.', 0, 'Box', '2025-09-22 09:36:30'),
(30, 'Shrek', 2001, 'Animation', 90, 7.9, 'https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcQg_Lj-AwA3TKS-FSwZ8c8V0zDIA4cnGrMGz0tGfAzakmcYhWr6ndm6EXpSrYYXCprXW9d6', 'https://www.youtube.com/embed/Z81BLGXt-a8', 'An ogre rescues a princess with the help of a talking donkey.', 0, 'Gold', '2025-09-22 09:36:30'),
(31, 'Frozen', 2013, 'Animation', 102, 7.4, 'https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcRSy7tBVMBxnb3qDs2KL2wvdx3lZhWZ2DYjg-yKqpKotvZd_f4cq9WLORbfNKl_3-kJzHJO', 'https://www.youtube.com/embed/L0MK7qz13bU', 'Two sisters battle a magical winter and discover family bonds.', 1, 'Platinum', '2025-09-22 09:36:30'),
(32, 'The Lion King', 1994, 'Animation', 88, 8.5, 'https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcRWwKdahmkJpbNfahOGIhiWjHl1UBLKCHOrqO3BLdR-zxHtGMXf1tjX28xeN30fBl-XXz3-AQ', 'https://www.youtube.com/embed/lFzVJEksoDY', 'Simba, a lion cub, must claim his destiny as king.', 1, 'Gold', '2025-09-22 09:36:30'),
(33, 'Up', 2009, 'Animation', 96, 8.2, 'https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcTYXRTP2hlQYqFbkwfOBO6YcTJp3kGBYi7T6CdhtjLSI-EBlKL8YYWHooea2P0IL7rRsYeObQ', 'https://www.youtube.com/embed/HWEW_qTLSEE', 'An old man and a young boy fly to South America in a house lifted by balloons.', 0, 'Box', '2025-09-22 09:36:30'),
(34, 'Inside Out', 2015, 'Animation', 95, 8.1, 'https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcRRX0nvzYUouwgov679t7sA7V2IPAWtVgFR439fRnwKPZy7oE0GxTaEimTpZuwjplw-_NpT', 'https://www.youtube.com/embed/yRUAzGQ3nSY', 'A girl’s emotions help her navigate life’s challenges.', 0, 'Gold', '2025-09-22 09:36:30'),
(35, 'Spirited Away', 2001, 'Animation', 125, 8.6, 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT2BOXxai36m4TLf6kXGg9eCzc6JDDbyr6cO6GwsPvgl-BWGCaIw0X3LbP6Vy18dXX9gAvM', 'https://www.youtube.com/embed/ByXuk9QqQkk', 'A young girl is trapped in a mysterious spirit world.', 1, 'Platinum', '2025-09-22 09:36:30'),
(36, 'Zootopia', 2016, 'Animation', 108, 8.0, 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSMBxvZMHQWqpdt1f1qolKkFcJffyK-mRAQI2HOEGnHhlruzI6vHjl89caHZGpDeS-5Exoi', 'https://www.youtube.com/embed/Kr5juNTaG14', 'A rabbit police officer teams up with a sly fox.', 0, 'Gold', '2025-09-22 09:36:30'),
(37, 'The Incredibles', 2004, 'Animation', 115, 8.0, 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRnY191utrc4daf9LEZPG2AF423fccFCdJYh6_m0ghtGlLCwuYMzvJ3M0CKb8l1AQJsvla3', 'https://www.youtube.com/embed/GLx26FNMDa8', 'A family of superheroes must live a normal suburban life.', 0, 'Box', '2025-09-22 09:36:30'),
(38, 'The Shawshank Redemption', 1994, 'Drama', 142, 9.3, 'https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcRipfEoI8fb4qxidki3e_kp3fr_Kopvoi2yCKcpJGf2ngnKweMR', 'https://www.youtube.com/embed/PLl99DlL6b4', 'Two imprisoned men bond over decades, finding solace and redemption.', 1, 'Gold', '2025-09-22 09:36:30'),
(39, 'Forrest Gump', 1994, 'Drama', 142, 8.8, 'https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcTNI2SBzYW95C8Wo7zYV3bzVzem58xPnUzsZGLsnLg17mSMgR574acQZpgNK7a5XeF3THjqgQ', 'https://www.youtube.com/embed/bLvqoHBptjg', 'The story of a simple man living through defining moments in history.', 0, 'Platinum', '2025-09-22 09:36:30'),
(40, 'The Godfather', 1972, 'Drama', 175, 9.2, 'https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcTWmKJlXjXTiE9hkekFBy9WCRMf0eKZx2mrsgenlO-qzr9H7v0A', 'https://www.youtube.com/embed/L4yo2Rupnm4', 'The powerful Corleone crime family struggles with succession.', 1, 'Gold', '2025-09-22 09:36:30'),
(41, 'Schindler’s List', 1993, 'Drama', 195, 9.0, 'https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcQyV9siRCnpGiiTwwZDAeWox4Hwy9wG-5V-cP5ZKhdI5kjn95DT', 'https://www.youtube.com/embed/mxphAlJID9U', 'A German industrialist saves Jews during the Holocaust.', 1, 'Box', '2025-09-22 09:36:30'),
(42, 'A Beautiful Mind', 2001, 'Drama', 135, 8.2, 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS_X93C4BBpKuvNiyPg3xf2TgLPtmrtXAuQ7xXXWOR1i3N1XMMJ7HAI3EBHR1bjPgLtdTxc', 'https://www.youtube.com/embed/EajIlG_OCvw', 'The story of mathematician John Nash and his battle with schizophrenia.', 0, 'Gold', '2025-09-22 09:36:30'),
(43, 'The Pursuit of Happyness', 2006, 'Drama', 117, 8.0, 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSW5mDPXOgS6E_2LJECbHxPT1x6s9Dv__YWcdkPw4Qr7lJ3QK3D7TXko5fj_D9ng1ka1prv', 'https://www.youtube.com/embed/DMOBlEcRuw8', 'A struggling salesman raises his son while pursuing a better future.', 0, 'Platinum', '2025-09-22 09:36:30'),
(44, 'Good Will Hunting', 1997, 'Drama', 126, 8.3, 'https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcSG4ngcb251BWcV9EGK9UK3iDsI1cefjllocQjRkJExV9v_MW7FIScJkWYVzlovKTronoAu7g', 'https://www.youtube.com/embed/ReIJ1lbL-Q8', 'A janitor at MIT is revealed to be a math genius.', 0, 'Gold', '2025-09-22 09:36:30'),
(45, '12 Years a Slave', 2013, 'Drama', 134, 8.1, 'https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcT1b14j_pNz97epkA_HRRjzxhzjTeSujqd4HfzJw1YZO1SvsDJMUHL4UTn7nvGfRAJ6YxQPnw', 'https://www.youtube.com/embed/z02Ie8wKKRg', 'A free man is kidnapped and sold into slavery.', 0, 'Box', '2025-09-22 09:36:30'),
(46, 'The Green Mile', 1999, 'Drama', 189, 8.6, 'https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcRLGZIO30f16J6P2Ep4b-rwxqu1CwwftXLnNC3GDmo3tWXlOTnIi2F1UB2B2NPBgpVvochg', 'https://www.youtube.com/embed/Ki4haFrqSrw', 'Guards witness miracles by a death-row inmate.', 0, 'Gold', '2025-09-22 09:36:30'),
(47, 'Parasite', 2019, 'Drama', 132, 8.6, 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQtQvs6kKr8c2c5wkwhuXOXEbJL9ddYnJCNyiSJ1Z7z51lRBDyy', 'https://www.youtube.com/embed/5xH0HfJHsaY', 'A poor family infiltrates a wealthy household.', 1, 'Platinum', '2025-09-22 09:36:30'),
(48, 'The Matrix', 1999, 'Sci-Fi', 136, 8.7, 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR5DoFtShSmClflZ0RzBj9JBMweU5IUVBCeEbbLeV2XPlCnTKNi', 'https://www.youtube.com/embed/vKQi3bBA1y8', 'A hacker discovers reality is a computer simulation.', 1, 'Gold', '2025-09-22 09:36:30'),
(49, 'Inception', 2010, 'Sci-Fi', 148, 8.8, 'https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcQovCe0H45fWwAtV31ajOdXRPTxSsMQgPIQ3lcZX_mAW0jXV3kH', 'https://www.youtube.com/embed/YoHD9XEInc0', 'A thief steals secrets through dream-sharing technology.', 1, 'Platinum', '2025-09-22 09:36:30'),
(50, 'Interstellar', 2014, 'Sci-Fi', 169, 8.6, 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSngBJ0B7UDrLUkDlp6DCQLsEYuWR-DiHwbnxFFCniB3HiP3f3NZmR1-lKSC34ge6YXu4LX', 'https://www.youtube.com/embed/zSWdZVtXT7E', 'Astronauts travel through a wormhole in search of a new home for humanity.', 0, 'Box', '2025-09-22 09:36:30'),
(51, 'Blade Runner 2049', 2017, 'Sci-Fi', 164, 8.0, 'https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcTCE1TNkOpywSs_Xa4FdDXEyvbs-dZObwb_MPZOwRLqf0QiFji-cwM8p0uIlrOrO9Fji4eeaw', 'https://www.youtube.com/embed/gCcx85zbxz4', 'A young blade runner uncovers a hidden secret that changes society.', 0, 'Gold', '2025-09-22 09:36:30'),
(52, 'Arrival', 2016, 'Sci-Fi', 116, 7.9, 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQO9qwnc0K3efH-V4JDY9UXsOjrQfyyzjc9Q0jXCAqQU0LJPSsM1KVvRFq-tTZ0Ra81iojR', 'https://www.youtube.com/embed/tFMo3UJ4B4g', 'A linguist must communicate with alien visitors.', 0, 'Platinum', '2025-09-22 09:36:30'),
(53, 'The Terminator', 1984, 'Sci-Fi', 107, 8.1, 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ-YbcuORbJbb9gEKJPqHl3O1mS5SCcFcZzxdW-ZAwx2uSI-1jN87WTxdwNmAgoEWhQjAxvgw', 'https://www.youtube.com/embed/nGrW-OR2uDk', 'A cyborg is sent back in time to kill Sarah Connor.', 0, 'Gold', '2025-09-22 09:36:30'),
(54, 'Alien', 1979, 'Sci-Fi', 117, 8.4, 'https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcROqmrMVzOXm78bp2aJec_ZFj5qXEnRLZAiCFXTxygy7w_f1d-k2GJ0kwuqhRVxIUkut4vSJQ', 'https://www.youtube.com/embed/ALiHcmb_6xI', 'A space crew battles a deadly extraterrestrial.', 0, 'Box', '2025-09-22 09:36:30'),
(55, 'Star Wars: A New Hope', 1977, 'Sci-Fi', 121, 8.6, 'https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcR0PZKqHSOul-W_4AuFl82Rz8thIUPy3EI45J8w1nZznbwCjg2uNLVBOTDGfOb2z3jFGm7u', 'https://www.youtube.com/embed/k-Ua033oKAk', 'Luke Skywalker begins his journey to become a Jedi.', 1, 'Gold', '2025-09-22 09:36:30'),
(56, 'Ex Machina', 2014, 'Sci-Fi', 108, 7.7, 'https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcQiBSWKUsQ8hPDbYIf5weY3zmWoqW5VWH4-Ke0oTFRf_jiUw3RReFfiLuDjwr5OqXYkYGCx4g', 'https://www.youtube.com/embed/EoQuVnKhxaM', 'A programmer tests the consciousness of a humanoid AI.', 0, 'Platinum', '2025-09-22 09:36:30'),
(57, 'Minority Report', 2002, 'Sci-Fi', 145, 7.6, 'https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcSxyIDJd00txh56rJ8BAcOPdjz2MRrS6n07hqELWu43TCVg_TcF55wmQ7mwyhtx6QjHOL4_', 'https://www.youtube.com/embed/lG7DGMgfOb8', 'A future cop prevents crimes before they happen.', 0, 'Gold', '2025-09-22 09:36:30'),
(58, 'The Good, the Bad and the Ugly', 1966, 'Western/Adventure', 161, 8.8, 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT-p1vR1-APAAZwcTQBBfAuXYHSFll9z6W2fK5-v8DhGVLJHR1h', 'https://www.youtube.com/embed/IFNUGzCOQoI', 'Three gunslingers search for buried gold during the Civil War.', 1, 'Gold', '2025-09-22 09:36:30'),
(59, 'Unforgiven', 1992, 'Western/Adventure', 130, 8.2, 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ-kBmmvd9MThMCysmOgVlkT71foW5X82FeNodcHAeMKwrJ8zkVxYm2Bb3HVeW6WRWwExe_rQ', 'https://www.youtube.com/embed/ftTX4FoBWlE', 'A retired gunslinger takes one last job for justice.', 0, 'Platinum', '2025-09-22 09:36:30'),
(60, 'True Grit', 2010, 'Western/Adventure', 110, 7.6, 'https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcTqPzvfbfXIXoc6kLd10olhvZzfZgijlxRldStXWTUJR4atyh9MrY0Ja2CZ4a_2WRjpKJHlmQ', 'https://www.youtube.com/embed/Q5fEgKj9QNs', 'A young girl hires a bounty hunter to track her father’s killer.', 0, 'Box', '2025-09-22 09:36:30'),
(61, 'Django Unchained', 2012, 'Western/Adventure', 165, 8.4, 'https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcR5Lfa4ibICyzzbnwtcbK3BYxq-3Hq8Jb88h-iCVrlAreileTgmiEecVYgYNh-vMyncuq_z1w', 'https://www.youtube.com/embed/_iH0UBYDI4g', 'A freed slave sets out to rescue his wife.', 0, 'Gold', '2025-09-22 09:36:30'),
(62, 'Tombstone', 1993, 'Western/Adventure', 130, 7.8, 'https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcQgl2aBhFY_p77tVK4_1D4k9Wpc5mRH_jwEFiqv84eimwaxUS74zOSH-QCqGJX_wB9C19Ps', 'https://www.youtube.com/embed/XTWYKf5hXIg', 'Wyatt Earp and Doc Holliday take on outlaws.', 0, 'Platinum', '2025-09-22 09:36:30'),
(63, 'Once Upon a Time in the West', 1968, 'Western/Adventure', 165, 8.5, 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRwT5-KXbs_8xKRrwgdOdT_BLRdDXWI7L4Q9XrXrKTNGk-Rzpqg', 'https://www.youtube.com/embed/MbXWMIIHsuE', 'A mysterious gunslinger arrives in a frontier town.', 1, 'Gold', '2025-09-22 09:36:30'),
(64, 'The Revenant', 2015, 'Western/Adventure', 156, 8.0, 'https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcSkdee7gA_U9lLfFV9DYkp-URexEPFmMyZWYywMz36rTp3iXmBXASlmHBjdVAlJG1hJB16A', 'https://www.youtube.com/embed/LoebZZ8K5N0', 'A frontiersman fights to survive after being left for dead.', 0, 'Box', '2025-09-22 09:36:30'),
(65, 'Butch Cassidy and the Sundance Kid', 1969, 'Western/Adventure', 110, 8.0, 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQoUKtmevKiekRSndgWHeMeBETcA_FkZEXXu4JU82AApEzYsYnFKVLvu40DLGpcsWzdPhBHpw', 'https://www.youtube.com/embed/TRu_uTn9YhE', 'Outlaws try to outrun the law in South America.', 0, 'Gold', '2025-09-22 09:36:30'),
(66, '3:10 to Yuma', 2007, 'Western/Adventure', 122, 7.7, 'https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcRSnm5xcZQ83Ompsgt8Qw68ypWm1wMyj1Z1AOj97Fmm7m2cvN7GDDv4Pu5cuhVUS3a8lvxe', 'https://www.youtube.com/embed/jX1m45CwvJ8', 'A rancher agrees to escort a captured outlaw to justice.', 0, 'Platinum', '2025-09-22 09:36:30'),
(67, 'The Magnificent Seven', 1960, 'Western/Adventure', 128, 7.8, 'https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcRk88Q1ys6NHiVbWR6HGyJTZgTpNZVtVOcUh5SlHmK9sNM0jFlCY42zlkZTA6pmervR_0Bw', 'https://www.youtube.com/embed/q-RBA0xoaWU', 'Seven gunfighters defend a Mexican village.', 0, 'Gold', '2025-09-22 09:36:30');

-- --------------------------------------------------------

--
-- Table structure for table `password_resets`
--

CREATE TABLE `password_resets` (
  `id` int(11) NOT NULL,
  `email` varchar(255) NOT NULL,
  `token` varchar(64) NOT NULL,
  `expires_at` datetime NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `password_resets`
--

INSERT INTO `password_resets` (`id`, `email`, `token`, `expires_at`, `created_at`) VALUES
(1, 'thinley@user.com', 'c0b5b887091b65b9dc5cc1209d44219b', '2025-09-21 15:00:43', '2025-09-21 12:00:43'),
(2, 'thinley@user.com', 'ca2706542d45e89adc3f2a0c63b25ea2', '2025-09-21 15:03:19', '2025-09-21 12:03:19');

-- --------------------------------------------------------

--
-- Table structure for table `payments`
--

CREATE TABLE `payments` (
  `id` int(10) UNSIGNED NOT NULL,
  `booking_id` int(10) UNSIGNED NOT NULL,
  `user_id` int(11) DEFAULT NULL,
  `amount` decimal(10,2) NOT NULL,
  `currency` char(3) NOT NULL DEFAULT 'AUD',
  `provider` varchar(40) NOT NULL DEFAULT 'stub',
  `status` enum('created','paid','failed') NOT NULL DEFAULT 'created',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `card_name` varchar(100) DEFAULT NULL,
  `card_brand` varchar(20) DEFAULT NULL,
  `card_last4` char(4) DEFAULT NULL,
  `exp_month` tinyint(4) DEFAULT NULL,
  `exp_year` smallint(6) DEFAULT NULL,
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `payments`
--

INSERT INTO `payments` (`id`, `booking_id`, `user_id`, `amount`, `currency`, `provider`, `status`, `created_at`, `card_name`, `card_brand`, `card_last4`, `exp_month`, `exp_year`, `updated_at`) VALUES
(1, 1, NULL, 80.00, 'AUD', 'stub', 'paid', '2025-08-18 03:44:41', NULL, NULL, NULL, NULL, NULL, '2025-08-22 14:13:11'),
(5, 6, NULL, 58.00, 'AUD', 'stub', 'paid', '2025-08-21 05:42:07', NULL, NULL, NULL, NULL, NULL, '2025-08-22 14:13:11'),
(6, 7, NULL, 90.00, 'AUD', 'stub', 'paid', '2025-08-21 05:42:58', NULL, NULL, NULL, NULL, NULL, '2025-08-22 14:13:11'),
(8, 23, NULL, 18.00, 'AUD', 'stub', 'paid', '2025-08-27 04:57:58', 'dorji', 'Card', '0000', 1, 2029, '2025-08-27 04:57:58'),
(9, 24, NULL, 22.00, 'AUD', 'stub', 'paid', '2025-08-27 05:07:01', 'dorji', 'Card', '0000', 1, 2029, '2025-08-27 05:07:01'),
(10, 26, NULL, 44.00, 'AUD', 'stub', 'paid', '2025-09-06 09:08:31', 'Nim Dema', 'Card', '0000', 1, 2028, '2025-09-06 09:08:31'),
(11, 27, NULL, 54.00, 'AUD', 'stub', 'paid', '2025-09-15 06:11:46', 'tashi prnjor', 'Card', '0000', 5, 2029, '2025-09-15 06:11:46'),
(12, 28, NULL, 18.00, 'AUD', 'stub', 'paid', '2025-09-15 22:43:34', 'dorji', 'Card', '0000', 1, 2027, '2025-09-15 22:43:34'),
(13, 32, 8, 22.00, 'AUD', 'stub', 'created', '2025-09-16 08:06:46', 'wangmo', 'Visa', '1111', 1, 2028, '2025-09-16 08:06:46'),
(14, 33, 8, 18.00, 'AUD', 'stub', 'created', '2025-09-16 08:09:10', 'dorji', 'Amex', '1111', 8, 2029, '2025-09-16 08:09:10'),
(15, 34, NULL, 22.00, 'AUD', 'stub', 'created', '2025-09-16 08:15:08', 'sangay', 'MasterCard', '1111', 1, 2029, '2025-09-16 08:15:08'),
(16, 29, NULL, 18.00, 'AUD', 'stub', 'created', '2025-09-16 08:16:36', 'sangay', 'Visa', '0000', 1, 2029, '2025-09-16 08:16:36'),
(17, 35, NULL, 18.00, 'AUD', 'stub', 'created', '2025-09-16 10:41:33', 'wangmo', 'Visa', '1111', 1, 2026, '2025-09-16 10:41:33'),
(18, 36, NULL, 18.00, 'AUD', 'stub', 'created', '2025-09-16 11:17:28', 'sangay', 'Debit', '0000', 1, 2029, '2025-09-16 11:17:28'),
(19, 37, NULL, 14.00, 'AUD', 'stub', 'created', '2025-09-16 11:56:46', 'sangay', 'MasterCard', '0000', 1, 2028, '2025-09-16 11:56:46'),
(20, 38, NULL, 130.00, 'AUD', 'stub', 'created', '2025-09-16 14:06:15', 'wangmo', 'Debit', '0000', 1, 2028, '2025-09-16 14:06:15'),
(21, 39, NULL, 54.00, 'AUD', 'stub', 'created', '2025-09-17 05:09:21', 'wangmo', 'Visa', '0000', 1, 2029, '2025-09-17 05:09:21'),
(22, 40, NULL, 22.00, 'AUD', 'stub', 'created', '2025-09-17 05:52:23', 'sangay', 'Visa', '0000', 1, 2029, '2025-09-17 05:52:23'),
(23, 41, NULL, 14.00, 'AUD', 'stub', 'created', '2025-09-25 05:47:57', 'tashi prnjor', 'Visa', '0000', 1, 2029, '2025-09-25 05:47:57'),
(24, 42, NULL, 28.00, 'AUD', 'stub', 'created', '2025-09-25 07:06:43', 'John Maw', 'MasterCard', '0000', 1, 2028, '2025-09-25 07:06:43'),
(25, 43, NULL, 154.00, 'AUD', 'stub', 'created', '2025-09-25 14:01:11', 'Karma Wangmo', 'Debit', '0000', 10, 2028, '2025-09-25 14:01:11');

-- --------------------------------------------------------

--
-- Table structure for table `reviews`
--

CREATE TABLE `reviews` (
  `id` int(10) UNSIGNED NOT NULL,
  `movie_id` int(10) UNSIGNED NOT NULL,
  `user_id` int(10) UNSIGNED NOT NULL,
  `rating` tinyint(3) UNSIGNED DEFAULT NULL CHECK (`rating` between 1 and 5),
  `text` text NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NULL DEFAULT NULL ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `reviews`
--

INSERT INTO `reviews` (`id`, `movie_id`, `user_id`, `rating`, `text`, `created_at`, `updated_at`) VALUES
(1, 2, 1, 2, 'i dont like this movie', '2025-08-18 03:14:00', NULL);

-- --------------------------------------------------------

--
-- Table structure for table `review_likes`
--

CREATE TABLE `review_likes` (
  `review_id` int(10) UNSIGNED NOT NULL,
  `user_id` int(10) UNSIGNED NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `review_likes`
--

INSERT INTO `review_likes` (`review_id`, `user_id`, `created_at`) VALUES
(1, 1, '2025-09-15 06:17:21');

-- --------------------------------------------------------

--
-- Table structure for table `seats`
--

CREATE TABLE `seats` (
  `id` int(10) UNSIGNED NOT NULL,
  `movie_id` int(10) UNSIGNED NOT NULL,
  `seat_no` varchar(10) NOT NULL,
  `status` enum('available','reserved','booked') DEFAULT 'available',
  `reserved_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `showtimes`
--

CREATE TABLE `showtimes` (
  `id` int(10) UNSIGNED NOT NULL,
  `movie_id` int(10) UNSIGNED NOT NULL,
  `starts_at` datetime NOT NULL,
  `auditorium` varchar(60) DEFAULT 'Screen 1',
  `price_gold` decimal(8,2) NOT NULL DEFAULT 22.00,
  `price_platinum` decimal(8,2) NOT NULL DEFAULT 18.00,
  `price_box` decimal(8,2) NOT NULL DEFAULT 14.00,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `showtimes`
--

INSERT INTO `showtimes` (`id`, `movie_id`, `starts_at`, `auditorium`, `price_gold`, `price_platinum`, `price_box`, `created_at`) VALUES
(1, 2, '2025-08-19 02:36:00', 'Screen 1', 22.00, 18.00, 14.00, '2025-08-18 03:14:41'),
(3, 6, '2025-08-30 09:10:00', 'Screen 1', 22.00, 18.00, 14.00, '2025-08-27 05:05:23'),
(4, 6, '2025-08-30 16:10:00', 'Screen 1', 22.00, 18.00, 14.00, '2025-08-27 05:05:40'),
(5, 20, '2025-09-28 13:58:00', 'Screen 1', 22.00, 18.00, 14.00, '2025-09-25 13:59:02'),
(6, 20, '2025-09-26 10:00:00', 'Screen 1', 22.00, 18.00, 14.00, '2025-09-25 13:59:49');

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` int(10) UNSIGNED NOT NULL,
  `first_name` varchar(80) NOT NULL,
  `last_name` varchar(80) NOT NULL,
  `email` varchar(160) NOT NULL,
  `role` enum('User','Staff','Admin') NOT NULL DEFAULT 'User',
  `status` enum('Active','Blocked') NOT NULL DEFAULT 'Active',
  `password_hash` varchar(255) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `reset_token` varchar(255) DEFAULT NULL,
  `reset_expires` datetime DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `first_name`, `last_name`, `email`, `role`, `status`, `password_hash`, `created_at`, `reset_token`, `reset_expires`) VALUES
(1, 'tashi', 'penjor', 'tashi@example.com', 'Admin', 'Active', '$2y$10$02pc4qGxYYT3sd.S0cVEKOI.ABayO0Syc1mhdWNBQYqh7UFlhpIBC', '2025-08-18 03:03:27', NULL, NULL),
(8, 'wangmo', 'chunku', 'wangmo@staff.com', 'Staff', 'Active', '$2y$10$Dpu17w3kpEWIY0jCd5fdfOtUyOONZxw.nhpiDRyZ.0K7Ks5XZvpQ2', '2025-09-15 11:32:23', 'f60e7cc2d85772cedf977e91d9f51b93', '2025-09-22 02:52:06'),
(15, 'thinley', 'Jamtsho', 'thinley@user.com', 'User', 'Active', '$2y$10$OIPziI7pjJ..H1ZzZUPwaOliw1wLUP1vELO7BX.ShhUaQVbhDsc4e', '2025-09-21 05:41:26', 'a354e1c5a776fe87e14d82d0e2eff2da', '2025-09-22 03:19:13'),
(16, 'John', 'Maw', 'johnmaw@gmail.com', 'User', 'Active', '$2y$10$FFO/nfdcpALe68rLrDJr9ujmdadg25xWR.a.7IrfmEixrRauqVwJ2', '2025-09-25 06:55:54', NULL, NULL);

--
-- Indexes for dumped tables
--

--
-- Indexes for table `bookings`
--
ALTER TABLE `bookings`
  ADD PRIMARY KEY (`id`),
  ADD KEY `user_id` (`user_id`),
  ADD KEY `showtime_id` (`showtime_id`);

--
-- Indexes for table `booking_seats`
--
ALTER TABLE `booking_seats`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `uq_seat_per_show` (`showtime_id`,`seat_label`),
  ADD KEY `fk_bs_booking` (`booking_id`);

--
-- Indexes for table `movies`
--
ALTER TABLE `movies`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `password_resets`
--
ALTER TABLE `password_resets`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `payments`
--
ALTER TABLE `payments`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `booking_id` (`booking_id`);

--
-- Indexes for table `reviews`
--
ALTER TABLE `reviews`
  ADD PRIMARY KEY (`id`),
  ADD KEY `movie_id` (`movie_id`),
  ADD KEY `user_id` (`user_id`);

--
-- Indexes for table `review_likes`
--
ALTER TABLE `review_likes`
  ADD PRIMARY KEY (`review_id`,`user_id`),
  ADD KEY `fk_like_user` (`user_id`);

--
-- Indexes for table `seats`
--
ALTER TABLE `seats`
  ADD PRIMARY KEY (`id`),
  ADD KEY `fk_movie` (`movie_id`);

--
-- Indexes for table `showtimes`
--
ALTER TABLE `showtimes`
  ADD PRIMARY KEY (`id`),
  ADD KEY `movie_id` (`movie_id`),
  ADD KEY `starts_at` (`starts_at`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `email` (`email`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `bookings`
--
ALTER TABLE `bookings`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=44;

--
-- AUTO_INCREMENT for table `booking_seats`
--
ALTER TABLE `booking_seats`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=83;

--
-- AUTO_INCREMENT for table `movies`
--
ALTER TABLE `movies`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=68;

--
-- AUTO_INCREMENT for table `password_resets`
--
ALTER TABLE `password_resets`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT for table `payments`
--
ALTER TABLE `payments`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=26;

--
-- AUTO_INCREMENT for table `reviews`
--
ALTER TABLE `reviews`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT for table `seats`
--
ALTER TABLE `seats`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `showtimes`
--
ALTER TABLE `showtimes`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=17;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `bookings`
--
ALTER TABLE `bookings`
  ADD CONSTRAINT `fk_b_show` FOREIGN KEY (`showtime_id`) REFERENCES `showtimes` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `fk_b_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `booking_seats`
--
ALTER TABLE `booking_seats`
  ADD CONSTRAINT `fk_bs_booking` FOREIGN KEY (`booking_id`) REFERENCES `bookings` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `payments`
--
ALTER TABLE `payments`
  ADD CONSTRAINT `fk_pay_booking` FOREIGN KEY (`booking_id`) REFERENCES `bookings` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `reviews`
--
ALTER TABLE `reviews`
  ADD CONSTRAINT `fk_rev_movie` FOREIGN KEY (`movie_id`) REFERENCES `movies` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `fk_rev_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `review_likes`
--
ALTER TABLE `review_likes`
  ADD CONSTRAINT `fk_like_review` FOREIGN KEY (`review_id`) REFERENCES `reviews` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `fk_like_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `seats`
--
ALTER TABLE `seats`
  ADD CONSTRAINT `fk_movie` FOREIGN KEY (`movie_id`) REFERENCES `movies` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `showtimes`
--
ALTER TABLE `showtimes`
  ADD CONSTRAINT `fk_show_movie` FOREIGN KEY (`movie_id`) REFERENCES `movies` (`id`) ON DELETE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
