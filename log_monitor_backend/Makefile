dev: # run in development mode
	uv run uvicorn src.log_monitor_backend.app:app --reload --host 0.0.0.0 --port 8888

start:
	

gen_req:
	uv pip compile pyproject.toml \
	--output-file requirements.txt \
	--no-deps \
	--no-header \
	--no-annotate

