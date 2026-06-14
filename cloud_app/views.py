from django.shortcuts import render
from django.http import JsonResponse
from django.views.decorators.http import require_http_methods

def index(request):
    """Home page view"""
    return render(request, 'index.html')

@require_http_methods(["POST"])
def upload_file(request):
    """Handle file upload"""
    try:
        if 'file' not in request.FILES:
            return JsonResponse({'error': 'No file provided'}, status=400)
        
        uploaded_file = request.FILES['file']
        # TODO: Save the file to storage
        
        return JsonResponse({
            'message': 'File uploaded successfully',
            'filename': uploaded_file.name,
            'size': uploaded_file.size
        })
    except Exception as e:
        return JsonResponse({'error': str(e)}, status=500)

@require_http_methods(["GET"])
def list_files(request):
    """Get list of user's files"""
    try:
        # TODO: Retrieve files from database
        files = [
            {
                'id': 1,
                'name': 'Document.pdf',
                'size': 2.4,
                'type': 'pdf',
                'date': '2024-01-15'
            },
            {
                'id': 2,
                'name': 'Photo.jpg',
                'size': 1.8,
                'type': 'image',
                'date': '2024-01-14'
            }
        ]
        return JsonResponse({'files': files})
    except Exception as e:
        return JsonResponse({'error': str(e)}, status=500)

@require_http_methods(["DELETE"])
def delete_file(request, file_id):
    """Delete a file"""
    try:
        # TODO: Delete file from storage
        return JsonResponse({'message': 'File deleted successfully'})
    except Exception as e:
        return JsonResponse({'error': str(e)}, status=500)

@require_http_methods(["GET"])
def get_storage_info(request):
    """Get user's storage information"""
    try:
        storage_info = {
            'total': 15,  # 15 GB
            'used': 2.3,  # 2.3 GB
            'available': 12.7,  # Remaining
            'file_count': 128
        }
        return JsonResponse(storage_info)
    except Exception as e:
        return JsonResponse({'error': str(e)}, status=500)
