# ParkPulse Command

Runnable hackathon prototype for Bengaluru illegal parking enforcement prioritization.

## Run

```powershell
cd C:\Users\harsh\Documents\Codex\2026-06-18\okay-so-i-have-a-hackathon\outputs\parkpulse-bengaluru
python -m http.server 8091
```

Then open `http://localhost:8091`.

## Official Dataset Loaded

The app now auto-loads `official_hotspots.json`, generated from the organizer CSV:

- Source rows: 298,450
- Candidate clusters: 6,336
- Dashboard hotspots: top 80 impact-ranked clusters
- Date range in IST: 2023-11-10 to 2024-04-08
- Validation labels: 115,400 approved, 50,074 rejected/duplicate, 132,976 unverified
- Repeat vehicles: 35,787 anonymized vehicle IDs appear more than once
- Highest repeat count: 55 violations by one anonymized vehicle ID
- ML confidence source: supervised validity classifier trained on approved vs rejected/duplicate labels
- Held-out model results: PR-AUC 0.812, ROC-AUC 0.682, F1 0.836, accuracy 0.730 on 33,063 test rows

The raw organizer CSV is not copied into this folder; only the compact dashboard-ready hotspot JSON is stored here.

## AI/ML Layer

The prototype includes a trained supervised model:

- Model: hashed-feature logistic regression trained with SGD
- Target: report validity (`approved` = valid, `rejected`/`duplicate` = noisy)
- Training rows: 132,411
- Held-out test rows: 33,063
- Features: vehicle type, violation type, offence code, police station, junction context, hour/shift/day, geo cell, SCITA sent flag
- Output: probability that each violation report is valid

Those probabilities are averaged into each hotspot as `mlConfidence` and used inside the final impact score. Uploaded CSVs without model predictions fall back to label-derived confidence.

## CSV Input

The dashboard accepts either hotspot-level rows or raw violation records.

Recommended raw-record columns:

```text
lat,lng,location,timestamp,vehicle_number,vehicle_type,violation_type,status
```

Useful aliases also work: `latitude`, `longitude`, `area`, `plate`, `registration_number`, `vehicle`, `violations`, `label`, `validation`, `approved`.

Status values such as `approved`, `valid`, `rejected`, `invalid`, and `unverified` are converted into confidence weights for the final priority score.

## Winning Demo Flow

1. Open the dashboard on the evening peak shift and point out that it is using the official CSV.
2. Point to the AI Model card: PR-AUC 0.812, F1 0.836, 33,063 held-out test rows.
3. Show the targeted-patrol gain over random baseline.
4. Click Safina Plaza Junction or KR Market Junction and explain the score: frequency, vehicle width, road criticality, peak multiplier, ML validity confidence, and officer-hours.
5. Switch to offender ranking and show graduated enforcement recommendations from real anonymized repeat vehicles.
6. Mention the caveat: these are estimated congestion-minutes from enforcement data, not measured traffic speed sensors.
