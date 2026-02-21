"""
Generate dummy data for ASHA system and insert it into Supabase
"""

import os
import json
from datetime import datetime, timedelta
import random
from supabase import create_client, Client

# Load Supabase configuration
def load_supabase_config():
    config_path = "supabase_config.json"
    if os.path.exists(config_path):
        with open(config_path, 'r') as f:
            return json.load(f)
    else:
        print("❌ supabase_config.json not found. Please set up Supabase first.")
        return None

def generate_dummy_data():
    """Generate realistic dummy data for ASHA forms"""
    
    villages = ["Rampur", "Shivganj", "Krishnanagar", "Mahadevpur", "Lakshmipur"]
    symptoms_pool = ["fever", "cough", "headache", "stomach_pain", "diarrhea", "vomiting", "cold", "body_ache"]
    medicines_pool = ["Paracetamol", "ORS", "Iron tablets", "Vitamin tablets", "Cough syrup"]
    diagnoses_pool = ["Common cold", "Fever", "Gastroenteritis", "Headache", "Body ache", "Nutritional deficiency"]
    
    dummy_records = []
    
    # Generate 50 patient visit records
    for i in range(50):
        village = random.choice(villages)
        symptoms = random.sample(symptoms_pool, random.randint(1, 3))
        medicines = random.sample(medicines_pool, random.randint(1, 2))
        
        # Create date within last 30 days
        created_date = datetime.now() - timedelta(days=random.randint(0, 30))
        
        record = {
            'form_type': 'patient_visit',
            'patient_name': f'Patient_{i+1}',
            'patient_age': random.randint(1, 80),
            'patient_gender': random.choice(['Male', 'Female']),
            'village': village,
            'symptoms': symptoms,
            'diagnosis': random.choice(diagnoses_pool),
            'medicines_given': medicines,
            'confidence_score': round(random.uniform(0.7, 0.95), 2),
            'language': random.choice(['english', 'hindi']),
            'created_at': created_date.isoformat(),
            'transcript': f'Patient {i+1} from {village} reporting {", ".join(symptoms)}',
            'record_data': {
                'symptoms': symptoms,
                'vital_signs': f'BP: {random.randint(110, 140)}/{random.randint(70, 90)}, Temp: {random.randint(98, 102)}°F',
                'diagnosis': random.choice(diagnoses_pool),
                'medicines_given': medicines,
                'referral_needed': random.choice([True, False]),
                'followup_date': (created_date + timedelta(days=random.randint(7, 30))).strftime('%Y-%m-%d')
            }
        }
        dummy_records.append(record)
    
    # Generate 20 ANC visit records
    for i in range(20):
        village = random.choice(villages)
        created_date = datetime.now() - timedelta(days=random.randint(0, 30))
        
        record = {
            'form_type': 'anc_visit',
            'patient_name': f'Pregnant_Woman_{i+1}',
            'patient_age': random.randint(18, 35),
            'patient_gender': 'Female',
            'village': village,
            'symptoms': ['pregnancy_checkup'],
            'diagnosis': 'Normal pregnancy',
            'medicines_given': ['Iron tablets', 'Folic acid'],
            'confidence_score': round(random.uniform(0.8, 0.95), 2),
            'language': random.choice(['english', 'hindi']),
            'created_at': created_date.isoformat(),
            'transcript': f'ANC checkup for pregnant woman {i+1} from {village}',
            'record_data': {
                'pregnancy_week': random.randint(12, 36),
                'weight': f'{random.randint(45, 70)} kg',
                'blood_pressure': f'{random.randint(110, 130)}/{random.randint(70, 85)}',
                'hemoglobin': f'{random.uniform(9.5, 12.5):.1f} g/dl',
                'complications': [],
                'supplements_given': ['Iron tablets', 'Folic acid'],
                'next_visit_date': (created_date + timedelta(days=28)).strftime('%Y-%m-%d')
            }
        }
        dummy_records.append(record)
    
    # Generate 15 immunization records
    vaccines = ['BCG', 'DPT', 'OPV', 'Measles', 'Hepatitis B']
    for i in range(15):
        village = random.choice(villages)
        created_date = datetime.now() - timedelta(days=random.randint(0, 30))
        vaccines_given = random.sample(vaccines, random.randint(1, 2))
        
        record = {
            'form_type': 'immunization',
            'patient_name': f'Child_{i+1}',
            'patient_age': random.randint(0, 5),
            'patient_gender': random.choice(['Male', 'Female']),
            'village': village,
            'symptoms': ['vaccination'],
            'diagnosis': 'Routine immunization',
            'medicines_given': vaccines_given,
            'confidence_score': round(random.uniform(0.85, 0.95), 2),
            'language': random.choice(['english', 'hindi']),
            'created_at': created_date.isoformat(),
            'transcript': f'Vaccination for child {i+1} from {village}',
            'record_data': {
                'child_age_months': random.randint(2, 60),
                'vaccines_given': vaccines_given,
                'vaccines_due': random.sample(vaccines, 1),
                'side_effects': [],
                'next_vaccine_date': (created_date + timedelta(days=random.randint(30, 90))).strftime('%Y-%m-%d')
            }
        }
        dummy_records.append(record)
    
    return dummy_records

def insert_dummy_data():
    """Insert dummy data into Supabase"""
    config = load_supabase_config()
    if not config:
        return False
    
    try:
        # Initialize Supabase client
        supabase = create_client(config['url'], config['anon_key'])
        
        # First, ensure we have an ASHA worker
        worker_result = supabase.table('asha_workers').select('id').limit(1).execute()
        
        if not worker_result.data:
            # Create a default ASHA worker
            worker_data = {
                'name': 'ASHA Worker Demo',
                'phone': '9999999999',
                'village': 'Primary Health Center',
                'district': 'Demo District',
                'state': 'Demo State'
            }
            worker_result = supabase.table('asha_workers').insert(worker_data).execute()
            worker_id = worker_result.data[0]['id']
        else:
            worker_id = worker_result.data[0]['id']
        
        # Generate dummy records
        print("🔄 Generating dummy data...")
        dummy_records = generate_dummy_data()
        
        # Insert records into asha_records table
        print(f"📝 Inserting {len(dummy_records)} records into Supabase...")
        
        for record in dummy_records:
            # Prepare data for asha_records table
            asha_record = {
                'asha_worker_id': worker_id,
                'form_type': record['form_type'],
                'patient_name': record['patient_name'],
                'patient_age': record['patient_age'],
                'patient_gender': record['patient_gender'],
                'record_data': record['record_data'],
                'confidence_score': record['confidence_score'],
                'transcript': record['transcript'],
                'language': record['language'],
                'created_at': record['created_at']
            }
            
            # Insert into asha_records
            result = supabase.table('asha_records').insert(asha_record).execute()
            
            if result.data:
                record_id = result.data[0]['id']
                
                # Insert into specific form tables based on form_type
                if record['form_type'] == 'patient_visit':
                    visit_data = {
                        'record_id': record_id,
                        'symptoms': record['symptoms'],
                        'vital_signs': record['record_data'].get('vital_signs', ''),
                        'diagnosis': record['diagnosis'],
                        'medicines_given': record['medicines_given'],
                        'referral_needed': record['record_data'].get('referral_needed', False),
                        'followup_date': record['record_data'].get('followup_date', '')
                    }
                    supabase.table('patient_visits').insert(visit_data).execute()
                
                elif record['form_type'] == 'anc_visit':
                    anc_data = {
                        'record_id': record_id,
                        'pregnancy_week': record['record_data'].get('pregnancy_week', 0),
                        'weight': record['record_data'].get('weight', ''),
                        'blood_pressure': record['record_data'].get('blood_pressure', ''),
                        'hemoglobin': record['record_data'].get('hemoglobin', ''),
                        'complications': record['record_data'].get('complications', []),
                        'supplements_given': record['record_data'].get('supplements_given', []),
                        'next_visit_date': record['record_data'].get('next_visit_date', '')
                    }
                    supabase.table('anc_visits').insert(anc_data).execute()
                
                elif record['form_type'] == 'immunization':
                    imm_data = {
                        'record_id': record_id,
                        'child_age_months': record['record_data'].get('child_age_months', 0),
                        'vaccines_given': record['record_data'].get('vaccines_given', []),
                        'vaccines_due': record['record_data'].get('vaccines_due', []),
                        'side_effects': record['record_data'].get('side_effects', []),
                        'next_vaccine_date': record['record_data'].get('next_vaccine_date', '')
                    }
                    supabase.table('immunizations').insert(imm_data).execute()
        
        print("✅ Successfully inserted dummy data into Supabase!")
        print(f"📊 Records created: {len(dummy_records)}")
        print("📍 Villages covered:", list(set([r['village'] for r in dummy_records])))
        return True
        
    except Exception as e:
        print(f"❌ Error inserting dummy data: {e}")
        return False

if __name__ == "__main__":
    print("🏥 ASHA System - Dummy Data Generator")
    print("="*50)
    
    success = insert_dummy_data()
    if success:
        print("\n🎉 Dummy data generation completed successfully!")
        print("Now you can view the heatmap with real data from Supabase.")
    else:
        print("\n❌ Failed to generate dummy data. Please check your Supabase configuration.")