//package com.habesha.backend.controller;
//
//import org.springframework.web.bind.annotation.*;
//import java.util.List;
//import com.habesha.model.ForumPost;
//import com.habesha.repository.ForumRepository;
//
//@RestController
//@RequestMapping("/api/forum")
//@CrossOrigin(origins = "http://localhost:3000")
//public class ForumController {
//    private final ForumRepository forumRepository;
//
//    public ForumController(ForumRepository forumRepository) {
//        this.forumRepository = forumRepository;
//    }
//
//    @GetMapping
//    public List<ForumPost> getAllPosts() {
//        return forumRepository.findAll();
//    }
//
//    @PostMapping
//    public ForumPost createPost(@RequestBody ForumPost post) {
//        return forumRepository.save(post);
//    }
//}
