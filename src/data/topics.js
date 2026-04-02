export const TOPICS_DATA = [
  {
    id: "python",
    title: "Python",
    modules: [
      {
        id: "python_fundamentals",
        title: "Python Fundamentals",
        items: [
          { id: "py_basics", title: "Basics" },
          { id: "py_oop", title: "OOP" },
          { id: "py_file", title: "File handling" },
          { id: "py_error", title: "Error handling" },
          { id: "py_ds", title: "Data structures" },
          { id: "py_practice", title: "Practice problems" }
        ]
      }
    ]
  },
  {
    id: "mysql",
    title: "MySQL",
    modules: [
      {
        id: "mysql_fundamentals",
        title: "MySQL Core Concepts",
        items: [
          { id: "sql_select", title: "SELECT, WHERE, GROUP BY, HAVING" },
          { id: "sql_joins", title: "Joins (inner, left, right)" },
          { id: "sql_sub", title: "Subqueries" },
          { id: "sql_window", title: "Window functions" },
          { id: "sql_practice", title: "Interview questions practice" }
        ]
      }
    ]
  },
  {
    id: "bigdata",
    title: "Big Data Engineering",
    modules: [
      {
        id: "bd_mod1",
        title: "Module 1: Fundamentals",
        items: [
          { id: "bd_what", title: "What & Why Big Data" },
          { id: "bd_road", title: "Roadmap" },
          { id: "bd_service", title: "Service Providers" },
          { id: "bd_sys", title: "System Configuration" }
        ]
      },
      {
        id: "bd_mod2",
        title: "Module 2: Hadoop",
        items: [
          { id: "hd_fw", title: "Hadoop Framework" },
          { id: "hd_hdfs", title: "HDFS" },
          { id: "hd_mr", title: "MapReduce" },
          { id: "hd_single", title: "Single Node Setup" },
          { id: "hd_quota", title: "HDFS Quotas" }
        ]
      },
      {
        id: "bd_mod3",
        title: "Module 3: Hive",
        items: [
          { id: "hive_arch", title: "Architecture" },
          { id: "hive_install", title: "Installation with MySQL" },
          { id: "hive_sql", title: "Hive SQL" },
          { id: "hive_tables", title: "Internal vs External Tables" },
          { id: "hive_part", title: "Partitioning (Static/Dynamic)" },
          { id: "hive_buck", title: "Bucketing" },
          { id: "hive_acid", title: "ACID Tables" },
          { id: "hive_orc", title: "ORC Format" },
          { id: "hive_udf", title: "UDF" }
        ]
      },
      {
        id: "bd_mod4",
        title: "Module 4: Apache Spark",
        items: [
          { id: "sp_intro", title: "Spark Intro & Architecture" },
          { id: "sp_rdd", title: "RDD (creation, transformations, actions)" },
          { id: "sp_sql", title: "Spark SQL with Hive" },
          { id: "sp_part", title: "Partitioning (repartition vs coalesce)" },
          { id: "sp_dedup", title: "Deduplication" },
          { id: "sp_jdbc", title: "JDBC Integration" },
          { id: "sp_udf", title: "UDF" },
          { id: "sp_reduce", title: "reduceByKey vs groupByKey" },
          { id: "sp_ma", title: "Moving Average" },
          { id: "sp_lin", title: "Data lineage" },
          { id: "sp_plan", title: "Logical vs Physical Plan" }
        ]
      },
      {
        id: "bd_mod5",
        title: "Module 5: Streaming & Kafka",
        items: [
          { id: "kf_install", title: "Kafka Installation" },
          { id: "kf_use", title: "Use Cases" },
          { id: "kf_proj", title: "Spark Streaming Project" }
        ]
      },
      {
        id: "bd_mod6",
        title: "Module 6: Cloud & Big Data",
        items: [
          { id: "cl_emr", title: "AWS EMR" },
          { id: "cl_dp", title: "Google Dataproc" },
          { id: "cl_bq", title: "BigQuery" },
          { id: "cl_onprem", title: "On-prem vs Cloud" }
        ]
      },
      {
        id: "bd_mod7",
        title: "Module 7: NoSQL",
        items: [
          { id: "ns_cap", title: "CAP Theorem" },
          { id: "ns_types", title: "Types of NoSQL DBs" }
        ]
      },
      {
        id: "bd_mod8",
        title: "Module 8: Interview Prep",
        items: [
          { id: "ip_top", title: "Top Questions" },
          { id: "ip_proj", title: "Project Explanation" },
          { id: "ip_res", title: "Resume Preparation" }
        ]
      }
    ]
  },
  {
    id: "aws",
    title: "AWS Internship",
    modules: [
      {
        id: "aws_mod1",
        title: "Core Services & Logging",
        items: [
          { id: "aws_serv", title: "Services learned (EC2, S3, IAM, Lambda, etc.)" },
          { id: "aws_log", title: "Daily internship tasks log" }
        ]
      }
    ]
  }
];

export const getTotalTasks = () => {
  let total = 0;
  TOPICS_DATA.forEach(section => {
    section.modules.forEach(mod => {
      total += mod.items.length;
    });
  });
  return total;
};

export const getFlatTopics = () => {
  const flat = [];
  TOPICS_DATA.forEach(section => {
    section.modules.forEach(mod => {
      mod.items.forEach(item => {
        flat.push({ ...item, sectionId: section.id, moduleId: mod.id, sectionTitle: section.title });
      });
    });
  });
  return flat;
};
