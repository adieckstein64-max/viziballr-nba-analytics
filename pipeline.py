import pandas as pd
from sqlalchemy import create_engine

# 1. DB Connection setup
DB_URL = 'mysql+mysqlconnector://root:Adieck642001!@localhost/nba_analytics'
engine = create_engine(DB_URL)


def load_and_process_data():
    try:
        # 2. Fetch raw data from SQL
        print("--- Fetching data from MySQL ---")
        df_players = pd.read_sql("SELECT * FROM players", engine)
        df_teams = pd.read_sql("SELECT * FROM teams", engine)

        # 3. Merge tables on team_id
        df = pd.merge(df_players, df_teams, on='team_id', suffixes=('_player', '_team'))

        # 4. Product Logic: Calculate Value Score (ROI)
        def calculate_score(row):
            salary_mil = row['annual_salary_usd'] / 1_000_000

            if salary_mil == 0 or pd.isna(salary_mil):
                return 0

            # ROI formula: Efficiency per Million USD
            score = row['efficiency'] / salary_mil

            # Age-based weighting (Younger players = higher long-term value)
            if row['age'] < 25:
                score *= 1.25
            elif row['age'] > 36:
                score *= 0.85

            return round(score, 2)

        # Apply logic to generate Value Score column
        df['value_score'] = df.apply(calculate_score, axis=1)

        return df

    except Exception as e:
        print(f"Connection Error: {e}")
        return None


# Execute processing engine
df_final = load_and_process_data()

if df_final is not None:
    # 5. Display top 'Market Gems'
    print("\n--- Top Value Players (High ROI) ---")
    top_gems = df_final.sort_values(by='value_score', ascending=False)
    print(top_gems[['name', 'efficiency', 'annual_salary_usd', 'value_score', 'team_name']].head())

    # 6. Export processed data for Tableau visualization
    df_final.to_csv('nba_processed_data.csv', index=False)
    print("\n--- Processed data saved to 'nba_processed_data.csv' ---")
# 7. Export processed data for React Dashboard
    df_final.to_json('data.json', orient='records', force_ascii=False, date_format='iso')