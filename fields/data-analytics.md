# Data and analytics

## Preparing data

Term | What it means | What you might say without it | Say this to Claude
---|---|---|---
Data cleaning | Fixing errors and gaps | "messy Excel" | Clean this data and log every change.
Missing values | Blank entries | "empty cells" | Report missing values by column before filling any.
Outlier | Value far from the rest | "weird number; extreme value skewing the average" | Flag outliers but don't delete them.
Deduplication | Removing repeats | "same person twice" | Deduplicate by email, keeping the latest.
ETL | Extract, transform, load | "move data every day" | Build an ETL job from this API to Postgres.
Data pipeline | Automated flow of data | "update by itself" | Make the pipeline safe to re-run.
Web scraping | Collecting data from pages | "copy from the website" | Check for an API and the site's terms before scraping.
Data warehouse | Central store for analysis | "all data in one place" | Do we need a warehouse at this size?
Data dictionary | Description of each field | "what does this column mean?" | Write a data dictionary for this file.
Pivot table | Summary by category | "totals by month and shop" | Make a pivot table of sales by month and region.

## Analysis

Term | What it means | What you might say without it | Say this to Claude
---|---|---|---
EDA | Exploratory data analysis, first look | "tell me about this data" | Do an EDA and give five findings with charts.
Mean vs median | Average vs middle value | "the average" | Use the median because salaries are skewed.
Percentile | Share of values below a point | "top 10%" | Report the 50th, 90th and 99th percentiles.
Distribution | How values are spread | "how it's spread" | Plot the distribution, not just the average.
Correlation vs causation | Moving together vs causing | "this caused that" | Say which claims are correlation only.
Confounder | Hidden factor behind both | "maybe something else" | List possible confounders.
Statistical significance | Unlikely to be only chance | "is it real?" | Test significance and report the effect size too.
Confidence interval | Range of plausible values | "how sure?" | Add 95% confidence intervals.
Sample size | Number of observations | "enough people?" | Calculate the sample size to detect a 2-point change.
Selection bias | Sample isn't representative | "only asked friends" | Check this survey for selection bias.
Hypothesis | Testable statement | "I think that" | Turn my guess into a testable hypothesis.
Cohort analysis | Tracking groups by start date | "do new users stay?" | Do a cohort analysis by sign-up month.
Funnel analysis | Drop-off per step | "where do they quit?" | Run a funnel analysis from visit to purchase.
Time series | Data ordered in time | "over the months" | Decompose this time series into trend and season.
Seasonality | Repeating pattern | "always up in December" | Adjust for seasonality.

## Presenting

Term | What it means | What you might say without it | Say this to Claude
---|---|---|---
Dashboard | One screen of key numbers | "see it all" | Build a dashboard answering three questions, not twenty charts.
Data visualization | Showing data as pictures | "make a graph" | Pick the chart type for this message and explain why.
Histogram | Bars of how often values occur | "bar thing of ages" | Draw a histogram with sensible bins.
Scatter plot | Dots of two measures | "dots graph" | Make a scatter plot with a trend line.
Heatmap | Color shows size | "color table" | Show activity by hour and day as a heatmap.
Box plot | Summary of spread | "compare groups" | Compare the groups with box plots.
Sankey diagram | Flows between stages | "where the money goes" | Show spending as a Sankey diagram.
Drill-down | Clicking into detail | "click to see more" | Add drill-down from region to store.
Event tracking | Recording user actions | "what do they click?" | Write an event tracking plan with names and properties.
