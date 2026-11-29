package com.travelai.backend.controller;

import com.travelai.backend.repository.HotelBookingRepository;
import com.travelai.backend.repository.PlaceRepository;
import com.travelai.backend.repository.PostRepository;
import com.travelai.backend.repository.TourBookingRepository;
import com.travelai.backend.repository.UserRepository;
import com.travelai.backend.repository.TourRepository;
import com.travelai.backend.repository.HotelRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.LinkedHashMap;
import java.util.Map;
import jakarta.persistence.EntityManager;

@RestController
@RequestMapping("/api/admin")
public class AdminController {

    private final EntityManager em;
    private final TourRepository tours;
    private final HotelRepository hotels;
    private final UserRepository userRepository;
    private final PostRepository postRepository;
    private final TourBookingRepository tourBookingRepository;
    private final HotelBookingRepository hotelBookingRepository;
    private final PlaceRepository placeRepository;

    public AdminController(
            EntityManager em, TourRepository tours, HotelRepository hotels,
            UserRepository userRepository,
            PostRepository postRepository,
            TourBookingRepository tourBookingRepository,
            HotelBookingRepository hotelBookingRepository,
            PlaceRepository placeRepository
    ) {
        this.em = em;
        this.tours = tours;
        this.hotels = hotels;
        this.userRepository = userRepository;
        this.postRepository = postRepository;
        this.tourBookingRepository = tourBookingRepository;
        this.hotelBookingRepository = hotelBookingRepository;
        this.placeRepository = placeRepository;
    }

    @GetMapping("/stats")
    public ResponseEntity<?> getStats() {
        long users = userRepository.count();
        long posts = postRepository.count();
        long tourBookings = tourBookingRepository.count() + canonicalCount("TOUR");
        long hotelBookings = hotelBookingRepository.count() + canonicalCount("HOTEL");
        long places = placeRepository.count();
        long activeSubscribers = countSafe("select count(distinct user_id) from monetization_user_subscriptions where status='ACTIVE' and expires_at > now()");
        long activeCampaigns = countSafe("select count(*) from monetization_ad_campaigns where status='ACTIVE' and ends_at > now()");

        long canonicalBookings = canonicalCount("TOUR") + canonicalCount("HOTEL");
        long totalBookings = tourBookings + hotelBookings;

        Map<String, Object> stats = new LinkedHashMap<>();
        stats.put("users", users);
        stats.put("posts", posts);
        stats.put("canonicalBookings", canonicalBookings);
        stats.put("totalBookings", totalBookings);
        stats.put("tourBookings", tourBookings);
        stats.put("hotelBookings", hotelBookings);
        stats.put("places", places);
        stats.put("activeSubscribers", activeSubscribers);
        stats.put("activeCampaigns", activeCampaigns);
        return ResponseEntity.ok(stats);
    }

    private long countSafe(String sql) {
        try {
            return ((Number) em.createNativeQuery(sql).getSingleResult()).longValue();
        } catch (Exception ignored) {
            return 0L;
        }
    }

    private long canonicalCount(String kind) {
        return ((Number)em.createNativeQuery("select count(*) from booking_reservations where cast(itinerary as jsonb)->>'kind'=:kind")
                .setParameter("kind", kind).getSingleResult()).longValue();
    }

    @GetMapping("/catalog/tours")
    public Object tours() { return tours.findAllByOrderByIdDesc(); }

    @GetMapping("/catalog/hotels")
    public Object hotels() { return hotels.findAllByOrderByIdDesc(); }

    @GetMapping("/users")
    public ResponseEntity<?> getAllUsers() {
        return ResponseEntity.ok(userRepository.findAll());
    }
}