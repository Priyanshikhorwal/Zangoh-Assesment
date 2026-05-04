package com.zangoh.workstation.service;

import com.zangoh.workstation.repository.ConversationRepository;
import org.springframework.stereotype.Service;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
public class DashboardService {

    private final ConversationRepository conversationRepo;

    public DashboardService(ConversationRepository conversationRepo) {
        this.conversationRepo = conversationRepo;
    }

    public Map<String, Object> getMetrics() {
        long total = conversationRepo.count();
        long resolved = conversationRepo.countResolved();
        long active = conversationRepo.countActive();
        long escalated = conversationRepo.countEscalated();
        Double avgTime = conversationRepo.avgResponseTime();
        Double avgSentiment = conversationRepo.avgSentiment();

        double resolutionRate = total > 0 ? (double) resolved / total * 100 : 0;
        double escalationRate = total > 0 ? (double) escalated / total * 100 : 0;
        double csatScore = avgSentiment != null ? avgSentiment * 100 : 78.0;

        // Format response time as mm:ss
        long seconds = avgTime != null ? Math.round(avgTime) : 84;
        String responseTimeFormatted = String.format("%02d:%02d", seconds / 60, seconds % 60);

        Map<String, Object> metrics = new HashMap<>();
        metrics.put("activeConversations", active);
        metrics.put("resolutionRate", Math.round(resolutionRate));
        metrics.put("avgResponseTime", responseTimeFormatted);
        metrics.put("csatScore", Math.round(csatScore));
        metrics.put("escalationRate", Math.round(escalationRate));
        metrics.put("totalConversations", total);

        // CSAT chart data (last 7 days mock)
        metrics.put("csatChartData", getCsatChartData());

        return metrics;
    }

    public List<Map<String, Object>> getReports() {
        return List.of(
            Map.of(
                "id", 1,
                "title", "Weekly Trend Overview",
                "type", "Trend",
                "description", "Track conversation volume and peak times.",
                "category", "Chat",
                "audience", 1234,
                "date", "Apr 12"
            ),
            Map.of(
                "id", 2,
                "title", "Top 10 Common Issues",
                "type", "Issues",
                "description", "List of frequent customer problems.",
                "category", "Website",
                "audience", 456,
                "date", "Apr 10"
            ),
            Map.of(
                "id", 3,
                "title", "Conversation Search Report",
                "type", "Search",
                "description", "Analyze filtered conversations by keyword.",
                "category", "Messenger",
                "audience", 987,
                "date", "Apr 8"
            ),
            Map.of(
                "id", 4,
                "title", "Agent Performance Summary",
                "type", "Performance",
                "description", "Compare agent responsiveness and satisfaction.",
                "category", "Mobile",
                "audience", 654,
                "date", "Apr 5"
            ),
            Map.of(
                "id", 5,
                "title", "Customer Sentiment Map",
                "type", "Trend",
                "description", "Heatmap of customer emotions across regions.",
                "category", "Global",
                "audience", 3210,
                "date", "Apr 15"
            )
        );
    }

    private Object[] getCsatChartData() {
        // Mock weekly CSAT data matching Figma bar chart
        return new Object[]{
            Map.of("day", "Mon", "score", 72),
            Map.of("day", "Tue", "score", 68),
            Map.of("day", "Wed", "score", 75),
            Map.of("day", "Thu", "score", 71),
            Map.of("day", "Fri", "score", 79),
            Map.of("day", "Sat", "score", 74),
            Map.of("day", "Today", "score", 79)
        };
    }
}
