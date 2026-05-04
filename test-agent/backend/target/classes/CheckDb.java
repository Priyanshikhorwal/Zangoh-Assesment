import java.sql.*;

public class CheckDb {
    public static void main(String[] args) throws Exception {
        Connection conn = DriverManager.getConnection("jdbc:mysql://localhost:3306/zangoh_workstation", "root", "aitr27");
        Statement stmt = conn.createStatement();
        ResultSet rs = stmt.executeQuery("SELECT name, top_p, speed FROM ai_agents");
        while (rs.next()) {
            System.out.println("Agent: " + rs.getString("name") + " | Top-p: " + rs.getDouble("top_p") + " | Speed: " + rs.getDouble("speed"));
        }
        conn.close();
    }
}
