package com.taskflow.controller;

import com.taskflow.service.GeminiService;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/ai")
@CrossOrigin(origins = "*")
public class AIController {

    private final GeminiService geminiService;

    public AIController(GeminiService geminiService) {
        this.geminiService = geminiService;
    }

    @PostMapping("/suggest")
    public Map<String, String> getSuggestion(@RequestBody Map<String, String> request) {
        String task = request.get("task");
        String prompt = "I have a task: '" + task + "'. Break this into 3-4 smaller actionable subtasks. Be brief and practical. Return only the subtasks as a numbered list.";
        String suggestion = geminiService.getAISuggestion(prompt);
        return Map.of("suggestion", suggestion);
    }

    @PostMapping("/prioritize")
    public Map<String, String> prioritize(@RequestBody Map<String, Object> request) {
        String tasks = request.get("tasks").toString();
        String prompt = "Given these tasks: " + tasks + ". Rank them by urgency and importance. Return a brief prioritized list with one sentence explaining each ranking.";
        String suggestion = geminiService.getAISuggestion(prompt);
        return Map.of("suggestion", suggestion);
    }
}
