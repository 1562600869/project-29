import java.io.BufferedReader;
import java.io.FileNotFoundException;
import java.io.FileReader;
import java.io.IOException;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

public class CsvAnalyzer {

    public static void main(String[] args) {
        if (args.length < 3) {
            System.out.println("用法: java CsvAnalyzer <CSV文件路径> <分组列索引> <数值列索引>");
            System.out.println("示例: java CsvAnalyzer data.csv 0 2");
            System.out.println("说明: 列索引从0开始，第一行为表头");
            return;
        }

        String filePath = args[0];
        int groupColIndex;
        int valueColIndex;

        try {
            groupColIndex = Integer.parseInt(args[1]);
            valueColIndex = Integer.parseInt(args[2]);
        } catch (NumberFormatException e) {
            System.err.println("错误: 列索引必须为整数");
            return;
        }

        if (groupColIndex < 0 || valueColIndex < 0) {
            System.err.println("错误: 列索引不能为负数");
            return;
        }

        analyze(filePath, groupColIndex, valueColIndex);
    }

    private static void analyze(String filePath, int groupColIndex, int valueColIndex) {
        Map<String, List<Double>> groupData = new HashMap<>();
        String[] headers = null;
        int lineNumber = 0;
        int skippedLines = 0;

        try (BufferedReader reader = new BufferedReader(new FileReader(filePath))) {
            String line;

            // 读取表头
            if ((line = reader.readLine()) != null) {
                lineNumber++;
                headers = parseLine(line);
                int maxIndex = Math.max(groupColIndex, valueColIndex);
                if (maxIndex >= headers.length) {
                    System.err.println("错误: 列索引越界。文件共有 " + headers.length + " 列 (索引0-" + (headers.length - 1) + ")，"
                            + "但请求的列索引为 " + maxIndex);
                    return;
                }
            } else {
                System.err.println("错误: CSV文件为空");
                return;
            }

            // 读取数据行
            while ((line = reader.readLine()) != null) {
                lineNumber++;

                // 跳过空行
                if (line.trim().isEmpty()) {
                    skippedLines++;
                    continue;
                }

                String[] fields = parseLine(line);

                // 列索引越界检查
                int maxIndex = Math.max(groupColIndex, valueColIndex);
                if (maxIndex >= fields.length) {
                    System.err.println("警告: 第 " + lineNumber + " 行列数不足，已跳过");
                    skippedLines++;
                    continue;
                }

                String groupKey = fields[groupColIndex].trim();
                String valueStr = fields[valueColIndex].trim();

                // 跳过分组键或数值为空的行
                if (groupKey.isEmpty() || valueStr.isEmpty()) {
                    skippedLines++;
                    continue;
                }

                // 解析数值
                double value;
                try {
                    value = Double.parseDouble(valueStr);
                } catch (NumberFormatException e) {
                    System.err.println("警告: 第 " + lineNumber + " 行数值列无法解析为数字 (\"" + valueStr + "\")，已跳过");
                    skippedLines++;
                    continue;
                }

                groupData.computeIfAbsent(groupKey, k -> new ArrayList<>()).add(value);
            }

        } catch (FileNotFoundException e) {
            System.err.println("错误: 文件不存在 - " + filePath);
            return;
        } catch (IOException e) {
            System.err.println("错误: 读取文件时发生异常 - " + e.getMessage());
            return;
        }

        if (groupData.isEmpty()) {
            System.out.println("没有有效的数据行可供统计。");
            return;
        }

        // 计算统计结果并按总和降序排序
        List<GroupResult> results = new ArrayList<>();
        for (Map.Entry<String, List<Double>> entry : groupData.entrySet()) {
            String group = entry.getKey();
            List<Double> values = entry.getValue();
            double sum = 0;
            for (double v : values) {
                sum += v;
            }
            double avg = sum / values.size();
            results.add(new GroupResult(group, sum, avg, values.size()));
        }

        results.sort((a, b) -> Double.compare(b.sum, a.sum));

        // 输出结果
        String groupColName = headers[groupColIndex];
        String valueColName = headers[valueColIndex];

        System.out.println("=== CSV统计分析结果 ===");
        System.out.println("分组列: " + groupColName + " (索引" + groupColIndex + ")");
        System.out.println("数值列: " + valueColName + " (索引" + valueColIndex + ")");
        System.out.println("有效数据行: " + (lineNumber - 1 - skippedLines) + " 行");
        if (skippedLines > 0) {
            System.out.println("跳过行数: " + skippedLines + " 行");
        }
        System.out.println();

        System.out.printf("%-20s %12s %12s %8s%n", groupColName, "总和", "平均值", "计数");
        System.out.println("-".repeat(56));

        for (GroupResult r : results) {
            System.out.printf("%-20s %12.2f %12.2f %8d%n", r.group, r.sum, r.avg, r.count);
        }
    }

    private static String[] parseLine(String line) {
        List<String> fields = new ArrayList<>();
        StringBuilder current = new StringBuilder();
        boolean inQuotes = false;

        for (int i = 0; i < line.length(); i++) {
            char c = line.charAt(i);
            if (c == '"') {
                if (inQuotes && i + 1 < line.length() && line.charAt(i + 1) == '"') {
                    current.append('"');
                    i++;
                } else {
                    inQuotes = !inQuotes;
                }
            } else if (c == ',' && !inQuotes) {
                fields.add(current.toString());
                current.setLength(0);
            } else {
                current.append(c);
            }
        }
        fields.add(current.toString());

        return fields.toArray(new String[0]);
    }

    private static class GroupResult {
        final String group;
        final double sum;
        final double avg;
        final int count;

        GroupResult(String group, double sum, double avg, int count) {
            this.group = group;
            this.sum = sum;
            this.avg = avg;
            this.count = count;
        }
    }
}
