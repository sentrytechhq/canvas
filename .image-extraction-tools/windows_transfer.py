import os
import runpy
import sys

# Windows stores the transfer helper's identity attributes in NTFS alternate
# streams. Keep the official helper unchanged and preserve its verification.
def set_attribute(path, name, value):
    with open(str(path) + ':' + name, 'wb') as stream:
        stream.write(value)
def get_attribute(path, name):
    with open(str(path) + ':' + name, 'rb') as stream:
        return stream.read()
os.setxattr = set_attribute
os.getxattr = get_attribute
helper = os.path.join(os.path.dirname(__file__), 'library_file_transfer.py')
sys.argv = [helper] + sys.argv[1:]
runpy.run_path(helper, run_name='__main__')
